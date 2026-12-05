import os

class Config:
    SECRET_KEY = 'library-secret-key'

    SQLALCHEMY_DATABASE_URI = 'postgresql+psycopg2://postgres:1234@localhost/library_db'

    SQLALCHEMY_TRACK_MODIFICATIONS = False

