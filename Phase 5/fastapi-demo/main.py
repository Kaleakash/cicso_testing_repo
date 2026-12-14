from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello Docker"}

@app.get("/employees/101")
def get_employee():
    return {
        "id": 101,
        "name": "Asha",
        "department": "Engineering"
    }