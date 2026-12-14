from pydantic import BaseModel, ConfigDict
class EmployeeCreate(BaseModel):
    name: str
    department: str
    salary: float

class EmployeeUpdate(BaseModel):
    name: str
    department: str
    salary: float

class EmployeeResponse(BaseModel):
    id: int
    name: str
    department: str
    salary: float

    model_config = ConfigDict(from_attributes=True)