# Agentic Workflows

A project documenting how I set up an agentic workflow for a full-stack app. I've opted to use services for auth (clerk) and db (neon) for the easy setup and following along. The area of focus however is on the AGENTS.md and /agent-instructions directory. These files contain my preferred architectural and design patterns an agent should follow.

## Structure

The project is organized as follows:

- `AGENTS.md`: Contains the root file for agents. I prefer to setup detailed guidelines and examples for agent behavior in numerous files organized by topic - but find it helpful to have a centralized reference. The table of contents in this file provides access to the various sections and examples within the document.
- `/agent-instructions`: Directory containing detailed instructions for agent behavior for every part of the full-stack app, ensuring agents follow the desired patterns and guidelines consistently. It also provides developers with a well organized reference for implementing and extending agent behavior in alignment with the established patterns.
- Other directories and files pertain to the full-stack app setup, including auth and database configurations.
