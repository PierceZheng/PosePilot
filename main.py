from fastapi import FastAPI, UploadFile, File
import time
import shutil
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def run_pose_estimation_model(image_path: str):
    print(f"Running pose estimation model on {image_path}")

    time.sleep(2)

    dummy_results = {
        "nose": [10, 10],
        "left_eye": [25, 25],
        "right_eye": [50, 50],
    }

    print("处理完成!")

    return dummy_results

@app.get("/")
async def read_root():
    return {"message": "Hello World！"}

@app.post("/upload-image")
async def create_upload_file(image: UploadFile):
    file_path = f"uploads/{image.filename}"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    pose_results = run_pose_estimation_model(file_path)
    return {"filename": image.filename, "info": "File saved successfully", "pose_results": pose_results}

# uvicorn main:app --reload