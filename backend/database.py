import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

def get_connection():
    try:
        conn = mysql.connector.connect(
            host=os.getenv("MYSQL_HOST"),
            user=os.getenv("MYSQL_USER"),
            password=os.getenv("MYSQL_PASSWORD"),
            database=os.getenv("MYSQL_DB"),
            connection_timeout=5
        )
        return conn
    except mysql.connector.Error as err:
        if err.errno == 2003:
            print(f"Virhe: Ei voi yhdistää MySQL-palvelimeen: {os.getenv('MYSQL_HOST')}")
        elif err.errno == 1045:
            print(f"Virhe: Väärät tunnistetiedot MySQL:lle")
        else:
            print(f"Tietokantavirhe: {err}")
        raise
