import re
from typing import Dict, Any

class OCRService:
    @staticmethod
    def extract_document_data(document_base64: str, document_type: str = "PASSPORT") -> Dict[str, Any]:
        """
        Simulate OCR processing on an uploaded document image.
        If the base64 contains a hint or if the request is generic, it parses synthetic details.
        Supports testing triggers:
        - If base64 contains or equals special strings, returns specific data.
        """
        # Default mock values
        data = {
            "first_name": "JOHN",
            "last_name": "DOE",
            "document_number": "P98765432",
            "nationality": "USA",
            "issuing_country": "USA",
            "date_of_birth": "1985-05-12",
            "expiry_date": "2029-10-18",
            "gender": "M",
            "mrz_valid": True,
            "raw_mrz": "P<USADOE<<JOHN<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<L8512171M2910182<<<<<<<<<<<<<<06",
        }
        
        # Check if the document_base64 is actually a special trigger
        if not document_base64:
            return data
            
        trigger = document_base64.upper()
        
        if "STOLEN" in trigger:
            data.update({
                "first_name": "WANTED",
                "last_name": "PERSON",
                "document_number": "P11111111",
                "nationality": "GBR",
                "issuing_country": "GBR",
            })
        elif "TAMPER" in trigger:
            data.update({
                "first_name": "ALEXANDER",
                "last_name": "TAMPERED",
                "document_number": "P22222222",
                "nationality": "CAN",
                "issuing_country": "CAN",
            })
        elif "EXPIRED" in trigger:
            data.update({
                "first_name": "SARAH",
                "last_name": "EXPIRED",
                "document_number": "P33333333",
                "expiry_date": "2023-01-01",
            })
        elif "MISMATCH" in trigger:
            data.update({
                "first_name": "MARIA",
                "last_name": "MISMATCH",
                "document_number": "P44444444",
                "nationality": "FRA",
                "issuing_country": "FRA",
            })
        elif "MULTIFAILS" in trigger:
            data.update({
                "first_name": "RODRIGO",
                "last_name": "MULTIFAILS",
                "document_number": "P99999999",
                "expiry_date": "2022-06-15",
                "nationality": "RUS",
                "issuing_country": "RUS",
            })
            
        return data
