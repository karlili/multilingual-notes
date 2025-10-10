# Multilingal Notes App

This projects has three major components
- a client facing frontend with server side running NextJs
- a nodejs server side running express for translations and summary endpoint
- a postgres database store the users, notes, generated notes summary and generated translations for notes for selected target language

Note that the generated translation and summarisation are running on free services provided by huggingface, there could be data inconsistency and resutls that doesn't guarantees correctness. For the purpose of the demo app, using those endpoint are just for a proof of concept. It would be advised to use services like OpenAI or Google Translations API for accurate and reliable results.


## Project Brief

### `note-client`
 - is the client facing application,  using NextJS v15 and react v19
 - written in typescript
 - it make uses of server actions in authentications and form posting
 - Default port is running on 3000
  
### `note-server`
- is the server endpoint implemeted with ExpressJS,
- written in typescript
- it serves the request for translations and summarisation generations.
- connects to the free huggingface inference endpoint. 
- Default port is running on 3001

## Setup

### What you need to have
- You will need to have docker to run the project locally.
- Configure the environment variables needed 
> 1. `POSTGRES_PASSWORD` which is currently defaulted as passw0rd
> 2. `HF_TOKEN` which you will need to get from huggingface.co with your own account
> 3. `SESSION_SECRET`for the JWT encryption secret is currently set to `SUPER_secret_KeY` 


There is a docker-compose.yml file at the project root. Both note-server, note-client and the postgres database will build, startup and run after you execute this command
```
docker compose up
```
![starting up with docker compose](./README/docker-startup.gif)

- if you want any customisation on the port exposed to the host machine, feel free to change it in the docker compose configuration

 
 ## Screenshots and walkthroughs

 ### 
 
 Head to the browser and visit `http://localhost:3000/` and you will be shown with the login page. Click on 'Create an account and start taking notes` if you don't have an account yet.

![account setup and login](./README/account_setup_login.gif)
 

### Create the note

![creating the first note](./README/creating_note.gif)

### Viewing the note, Summary and Translations
![viewing the note](./README/viewing.gif)
 
 ## Development Environemnt

 If you are using vscode editor or any other IDE that supports devcontainers. The project has included a configuration inside the folder `.devcontainer`. With that you can easily open it up from your IDE of your choice. It supports docker-in-docker inside the environment, so you can still run `docker compose up` inside as you would normally do.
  



## Credits and Special mentions to packages used
- [dizzle](https://orm.drizzle.team) - orm for relational database mapping
- [zod](https://zod.dev/) - powerful and customisable validation framework 
- [nextjs](https://nextjs.org) - nextjs
- [shadcn](https://ui.shadcn.com/) - Foundation component with the ability that you could customise it to suit the look-n-feel of your application
- [tailwindcss](https://tailwindcss.com/) - awesome and composable style you can easily adopt to your application