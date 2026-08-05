from .database import engine
from .models import SQLModel

if __name__ == '__main__':
    SQLModel.metadata.create_all(engine)
    print("Created database tables")
