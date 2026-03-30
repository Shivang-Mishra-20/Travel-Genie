from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.generate_trip import router as trip_router

app = FastAPI(title="Travel-Genie API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(trip_router, prefix="/api")


@app.get("/")
def root():
    return {"message": "Travel-Genie API is running 🚀"}
