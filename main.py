from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.parsers.payroll_parser import parse_payroll_pdf
from app.models import PayrollResponse

app = FastAPI(title="Payroll Extraction API")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/extract-payroll", response_model=PayrollResponse)
async def extract_payroll(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Upload only PDF files")

    try:
        file_bytes = await file.read()
        parsed = parse_payroll_pdf(file_bytes)
        return parsed
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
