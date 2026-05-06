from pymongo import MongoClient

client =  MongoClient("mongodb+srv://arpits2618_db_user:Pqe5Pody5fuTnLhN@bhayat.d8qthl6.mongodb.net/olympiad_db")
db = client["olympiad_db"]

admins = db["admins"]
otps = db["admin_otps"]