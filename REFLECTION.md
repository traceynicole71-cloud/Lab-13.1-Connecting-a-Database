Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)? 

We want to whitelist IP addresses to minimize the attack surface by creating a barrier to others without the IP address.  (0.0.0.0/0) allows anybody to access from their IP address.


What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?  

dotenv bascially holds keys and secrets that the developer doesn't want anyone else to have access to. 


If your application failed to connect, what are the first few steps you would take to debug the issue?

We want to verify out connection string and ensure that our user and password is correct
