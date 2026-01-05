from pydantic import BaseModel
from typing import List, Optional

class EmployeeDetails(BaseModel):
    employee_name: Optional[str]
    employee_id: Optional[str]
    pay_period: Optional[str]
    department: Optional[str]

class WorkEntry(BaseModel):
    date: str
    description: str
    hours_worked: str
    earnings: str
    taxes: str
    net_pay: str

class PayrollSummary(BaseModel):
    total_days: str
    total_hours: str
    total_earnings: str
    total_taxes: str
    total_net_pay: str

class PayrollResponse(BaseModel):
    employee_details: EmployeeDetails
    work_entries: List[WorkEntry]
    summary: PayrollSummary
