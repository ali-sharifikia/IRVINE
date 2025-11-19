import subprocess
import asyncio
from concurrent.futures import ThreadPoolExecutor
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pathlib import Path
import os

app = FastAPI()
executor = ThreadPoolExecutor()

# Allow JS in browser to fetch from backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

# 🔧 MOUNT STATIC FILES
app.mount("/js", StaticFiles(directory="frontend/js"), name="js")
app.mount("/css", StaticFiles(directory="frontend/css"), name="css")
app.mount("/assets", StaticFiles(directory="frontend/assets"), name="assets")
app.mount("/data", StaticFiles(directory="backend/data"), name="data")

async def run_script_async(script_path: str):
    loop = asyncio.get_event_loop()
    try:
        await loop.run_in_executor(executor, lambda: subprocess.run(["python", script_path], check=True))
    except subprocess.CalledProcessError as e:
        print(f"❌ Script {script_path} failed with error: {e}")
        raise

# HTML Pages
@app.get("/")
def get_index():
    subprocess.run(["python", "backend/scripts/generate_country_json.py"], check=True)
    return FileResponse("frontend/index.html")

class FilterInput(BaseModel):
    countries: list[str]

@app.post("/apply-filter/")
def apply_filter(filter: FilterInput):
    print("🚀 Received filter:", filter.countries)
    with open("backend/data/selected_countries.json", "w") as f:
        json.dump({"countries": filter.countries}, f)
    return {"status": "Filter saved to backend/data/selected_countries.json"}

@app.get("/data/selected_countries.json")
def get_selected_countries():
    with open("backend/data/selected_countries.json", "r") as f:
        data = json.load(f)
    return JSONResponse(
        content=data,
        headers={
            "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
        }
    )

# @app.get("/analysis")
# async def get_analysis():
#     try:
#         print("🔁 Running preprocessing scripts...")
#         await asyncio.gather(
#             run_script_async("backend/scripts/generate_date_json.py"),
#             run_script_async("backend/scripts/generate_main_json.py")
#         )
#         print("✅ Scripts finished.")
#         return FileResponse("frontend/analysis.html")
#     except Exception as e:
#         return JSONResponse(
#             status_code=500,
#             content={"error": "Script execution failed", "details": str(e)}
#         )

@app.get("/analysis")
async def get_analysis():
    # 🛑 Skip script execution during development
    print("⚠️ Skipping script execution. Serving analysis.html only.")
    return FileResponse("frontend/analysis.html")

@app.get("/analysis/canada")
def get_analysis_canada():
    # Run the Canada Vigilance preprocessor synchronously
    try:
        subprocess.run(["python", "backend/scripts/generate_CanadaVigilance_json.py"], check=True)
        # Serve analysis.html with a query so the frontend knows which files to load
        return FileResponse("frontend/analysis.html")
    except subprocess.CalledProcessError as e:
        return JSONResponse(
            status_code=500,
            content={"error": "Canada Vigilance script failed", "details": str(e)}
        )


@app.get("/compare")
async def compare_page():
    """
    Serve the compare page. No new 'compare cube' is generated.
    The frontend JS will directly load:
      /data/Main_missing_analysis.json
      /data/Main_missing_CanadaVigilance_analysis.json
    """
    try:
        return FileResponse(
            "frontend/compare.html",
            headers={
                "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
                "Pragma": "no-cache",
                "Expires": "0",
            },
        )
    except Exception as e:
        print(f"❌ Failed to serve compare.html: {e}")
        return JSONResponse(
            status_code=500,
            content={"error": "Failed to serve compare page", "details": str(e)},
        )