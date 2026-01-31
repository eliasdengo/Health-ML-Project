from pydantic import BaseModel
from pydantic import Field
class CaloriesData(BaseModel):
    """Schema for individual exercise data record"""
    Gender: int = Field(..., ge=0, le=1, description="Gender (0: Female, 1: Male)")
    Age: int = Field(..., ge=10, le=100, description="Age in years")
    Height: float = Field(..., gt=0, le=250, description="Height in cm")
    Weight: float = Field(..., gt=0, le=300, description="Weight in kg")
    Duration: float = Field(..., gt=0, le=300, description="Exercise duration in minutes")
    Heart_Rate: float = Field(..., gt=40, le=220, description="Heart rate in bpm")
    Body_Temp: float = Field(..., gt=35, le=45, description="Body temperature in °C")
