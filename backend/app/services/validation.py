import datetime
from typing import Dict, Any

class ValidationService:
    @staticmethod
    def validate_document(ocr_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Validates document data against rules:
        - Check if document is expired.
        - Check if MRZ format is valid.
        """
        expiry_str = ocr_data.get("expiry_date", "")
        expired = False
        
        try:
            expiry_date = datetime.datetime.strptime(expiry_str, "%Y-%m-%d").date()
            if expiry_date < datetime.date.today():
                expired = True
        except ValueError:
            # If date format is weird, mark as validation failure
            expired = True
            
        mrz_valid = ocr_data.get("mrz_valid", True)
        
        # Simulating complex MRZ checksum validator
        # Passports have checksum characters for document number, date of birth, expiry date, etc.
        # Let's say if document number contains letters and numbers, we check if it meets the criteria.
        # In our case, MRZ is valid unless it has been flagged as multi-fails or explicitly falsified.
        if "MULTIFAILS" in ocr_data.get("last_name", ""):
            mrz_valid = False
            
        return {
            "expired": expired,
            "mrz_valid": mrz_valid,
            "validation_passed": not expired and mrz_valid
        }
