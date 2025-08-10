# chat-online

## Project Description

chat-online is a web-based online chat system project that includes both a server (backend) and a client (frontend). The system allows users to register, log in, chat in real-time, and perform various actions on their messages. The system was designed with an emphasis on user authentication, data security, and the ability to instantly update content for all connected users.

### Key Features:

  * *Registration and Login:* New users can register for the system, and existing users can log in securely.
  * *Real-time Chat:* Messages are published in chronological order and are instantly displayed to all connected users.
  * *Message Management:* Every user can edit and delete their own messages.
  * *User List:* A display of all users currently connected to the chat.
  * *Message Filtering:* Ability to filter messages by keywords or a date range.
  * *Admin Role:* A special role that allows an administrator to view the system's audit log.
  * *Security:* Uses common authentication protocols and a secure connection.
  * *Audit Log:* Every user action is saved in a dedicated database along with timestamp information.

-----

## Technological Stack

The project is composed of three core services managed using Docker:

  * *Server (Backend):* Built with Node.js, Express.js, and Socket.io. The server handles API requests, user authentication, and real-time communication.
  * *Client (Frontend):* Based on React or another frontend library that runs on Node.js.
  * *Database:* The project uses PostgreSQL for storing data such as users, messages, and the audit log.

-----

## Installation and Setup Instructions

To run the project, you must use Docker and Docker Compose.

### Prerequisites

Make sure you have the following installed:

  * *Docker*
  * *Docker Compose*

### Installation and Run Steps

1.  *Clone the repository:*

    bash
    git clone https://github.com/OsnatProgrammerchat-online.git
    cd chat-online
    

2.  *Configuration:*
    The server and client directories contain docker-compose.yml and Dockerfile files with all the necessary configurations.

3.  *Start the Project:*
    Run the following command from the project's root directory:

    bash
    docker-compose up --build
    

    This command will build the server and client images and run all services, including the database.

### Accessing the System

  * *Client:* After startup, you can access the system at http://localhost:3000.
  * *Server:* The server will run at http://localhost:5000.
  * *Database:* The database will be available on port 5432.

### Important Notes

  * The first time you run the project, it will automatically create the database tables using the initializeDatabase function.
  * To shut down all services, run the following command:
    bash
    docker-compose down
    

    -----