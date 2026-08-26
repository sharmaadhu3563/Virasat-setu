from typing import Dict, Any

class DatabaseVerificationService:
    @staticmethod
    def query_databases(ocr_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Simulates lookups in national and international security databases.
        - Watchlist check (National Security)
        - Interpol Red Notices
        - Lost, Stolen or Damaged Passports list
        """
        first_name = ocr_data.get("first_name", "").upper()
        last_name = ocr_data.get("last_name", "").upper()
        doc_num = ocr_data.get("document_number", "").upper()
        
        watchlist_match = False
        interpol_match = False
        stolen_match = False
        
        # Trigger conditions for demo
        if "WANTED" in first_name or "PERSON" in last_name or "11111111" in doc_num:
            watchlist_match = True
            interpol_match = True
        elif "MULTIFAILS" in last_name or "99999999" in doc_num:
            watchlist_match = True
            stolen_match = True
            
        return {
            "db_watchlist_match": watchlist_match,
            "db_interpol_match": interpol_match,
            "db_stolen_match": stolen_match,
            "queries_executed": [
                "National-Security-Border-Watchlist",
                "Interpol-Red-Notice-Registry",
                "SLTD-Database-V3"  # Stolen and Lost Travel Documents
            ]
        }
