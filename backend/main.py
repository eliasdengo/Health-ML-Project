from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import pickle
from models.heart import HeartDiseaseFeatures
from models.calories import CaloriesData
from models.diabetes import DiabetesData
from models.covid19 import CovidSymptoms
# Import your models
# Make sure models/diabetes.py exists with correct content
# from models.diabetes import DiabetesData

# If the import above fails, you can define the model inline:


app = FastAPI(title="Health ML Project", version="1.0.0")

origins = [
    "http://localhost:3000",  # Your React dev server
    "http://localhost:8000",  # Added as suggested
]

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model once when the app starts
diabetes_model = None
scaler = None
calories_model= None
heart_model= None
covid_model= None
def diabetes_load_model():
    global diabetes_model
    global scaler
    try:
        with open("model_diabetes.pkl", "rb") as f:
            diabetes_model = pickle.load(f)
        with open("scaler_diabetes.pkl", "rb") as f:
            scaler = pickle.load(f)
        print("Model and scaler loaded successfully")
        return True
    except FileNotFoundError as e:
        print(f"Model file not found: {e}")
        return False
    except Exception as e:
        print(f"Error loading model/scaler: {e}")
        return False
    
def calories_load_model():
    global calories_model
    try:
        with open("calories_burnt_model.pkl", "rb") as f:
            calories_model = pickle.load(f)
        print("Model and scaler loaded successfully")
        return True
    except FileNotFoundError as e:
        print(f"Model file not found: {e}")
        return False
    except Exception as e:
        print(f"Error loading model/scaler: {e}")
        return False
    

def heart_load_model():
    global heart_model
    try:
        with open("heart_disease_model.pkl", "rb") as f:
            heart_model = pickle.load(f)
        print("Model and scaler loaded successfully")
        return True
    except FileNotFoundError as e:
        print(f"Model file not found: {e}")
        return False
    except Exception as e:
        print(f"Error loading model/scaler: {e}")
        return False
    
def covid_load_model():
    global covid_model
    try:
        with open("covid19_model.pkl", "rb") as f:
            covid_model = pickle.load(f)
        print("Model and scaler loaded successfully")
        return True
    except FileNotFoundError as e:
        print(f"Model file not found: {e}")
        return False
    except Exception as e:
        print(f"Error loading model/scaler: {e}")
        return False
# Load model on application startup
@app.on_event("startup")
async def startup_event():
    if not diabetes_load_model():
        print("WARNING: Model failed to load on startup. Endpoints will return errors.")

@app.get("/")
async def root():
    return {"message": "your health first "}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "model_loaded": True}

@app.post("/heart-disease-predict")
async def predict_heart_disease(features: HeartDiseaseFeatures):
     # Check if model and scaler are loaded
    if heart_model is None:
        if not heart_load_model():
            raise HTTPException(
                status_code=503, 
                detail="Model not available. Please try again later."
            )
    
    try:
        # Convert input data to list (without numpy)
        input_data = [[
            features.age,
            features.sex,
            features.cp,
            features.trestbps,
            features.chol,
            features.fbs,
            features.restecg,
            features.thalach,
            features.exang,
            features.oldpeak,
            features.slope,
            features.ca,
            features.thal
        ]]

        
         # Make prediction
        prediction = heart_model.predict(input_data)
        
        # Prepare response      
        predict_heart_disease = float(prediction[0])  # Convert to float for JSON serialization
        if predict_heart_disease == 1:
            predict_heart_disease = "The person is likely to have heart disease."
        else:
            predict_heart_disease = "The person is unlikely to have heart disease."
        return {"predict_heart_disease": predict_heart_disease}   

    except Exception as e:
        print(f"Error in prediction: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")


@app.post("/diabetes-predict")
async def predict_diabetes(features: DiabetesData):
    # Check if model and scaler are loaded
    if diabetes_model is None or scaler is None:
        if not diabetes_load_model():
            raise HTTPException(
                status_code=503, 
                detail="Model not available. Please try again later."
            )
    
    try:
        # Convert input data to list (without numpy)
        input_data = [
            features.Pregnancies,
            features.Glucose,
            features.BloodPressure,
            features.SkinThickness,
            features.Insulin,
            features.BMI,
            features.DiabetesPedigreeFunction,
            features.Age
        ]
        
        # Create a 2D array (list of lists) for sklearn
        # sklearn expects shape (1, n_features) for single prediction
        input_2d = [input_data]
        
        # Scale the data
        scaled_data = scaler.transform(input_2d)
        
        # Make prediction
        prediction = diabetes_model.predict(scaled_data)
        
        # Prepare response
        if prediction[0] == 1:
            result = "The person is likely to have diabetes."
        else:
            result = "The person is unlikely to have diabetes."
        
        return result
        
    except Exception as e:
        print(f"Error in prediction: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.post("/calorie-predict")
async def predict_calorie(features: CaloriesData):
    # Check if model and scaler are loaded
    if calories_model is None or scaler is None:
        if not calories_load_model():
            raise HTTPException(
                status_code=503, 
                detail="Model not available. Please try again later."
            )
    try:
        # Convert input data to 2D array with shape (1, 7)
        input_data_cal = [[
            features.Gender,
            features.Age,
            features.Height,
            features.Weight,
            features.Duration,
            features.Heart_Rate,
            features.Body_Temp
        ]]  # Note the double brackets for 2D array
        
        
        # Make prediction
        prediction = calories_model.predict(input_data_cal)
        
        # Prepare response      
        calories_burnt = float(prediction[0])  # Convert to float for JSON serialization
        return {"calories_burnt": calories_burnt}   
        
    except Exception as e:
        print(f"Error in prediction: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")
    
@app.post("/covid19-predict")
async def predict_covid19(features: CovidSymptoms):
    # Check if model and scaler are loaded
    if covid_model is None:
        if not covid_load_model():
            raise HTTPException(
                status_code=503, 
                detail="Model not available. Please try again later."
            )
    
    try:
        # Convert input data to list (without numpy)
        input_data = [[
            features.breathing_problem,
            features.fever,
            features.dry_cough,
            features.sore_throat,
            features.running_nose,
            features.asthma,
            features.chronic_lung_disease,
            features.headache,
            features.heart_disease,
            features.diabetes,
            features.hyper_tension,
            features.fatigue,
            features.gastrointestinal,
            features.abroad_travel,
            features.contact_with_covid_patient,
            features.attended_large_gathering,
            features.visited_public_exposed_places,
            features.family_working_in_public_exposed_places,
            features.wearing_masks,
            features.sanitization_from_market
        ]]

        
         # Make prediction
        prediction = covid_model.predict(input_data)
        
        # Prepare response      
        predict_covid19 = float(prediction[0])  # Convert to float for JSON serialization
        if predict_covid19 == 1:
            predict_covid19 = "The person is likely to have COVID-19."
        else:
            predict_covid19 = "The person is unlikely to have COVID-19."
        return predict_covid19  

    except Exception as e:
        print(f"Error in prediction: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)