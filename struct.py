import os

PROJECT_NAME = "task-manager"

STRUCTURE = {
    "frontend": {
        "src": {
            "components": {},
            "pages": {},
            "services": {},
            "styles": {},
            "utils": {},
        },
        "public": {},
        "package.json": None,
    },
    "backend": {
        "src": {
            "controllers": {},
            "models": {},
            "routes": {},
            "middleware": {},
            "config": {},
            "utils": {},
        },
        "package.json": None,
        ".env": None,
    },
    "database": {
        "schema.sql": None,
    },
    "docker-compose.yml": None,
    "README.md": None,
    ".gitignore": None,
}


def create_structure(base_path, structure):
    for name, content in structure.items():
        path = os.path.join(base_path, name)

        # If it's a file
        if content is None:
            open(path, "w").close()
            print(f"Created file: {path}")

        # If it's a directory
        else:
            os.makedirs(path, exist_ok=True)
            print(f"Created directory: {path}")
            create_structure(path, content)


if __name__ == "__main__":
    os.makedirs(PROJECT_NAME, exist_ok=True)
    create_structure(PROJECT_NAME, STRUCTURE)
    print("\n✅ Task Manager project structure created successfully!")
