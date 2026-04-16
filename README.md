# Team Members Web Part

A custom SharePoint Framework (SPFx) web part that displays team member profile cards built with React and TypeScript.

## Live Demo
[View Live on SharePoint](https://devtechsolutionsllc.sharepoint.com/sites/MyPowerPlatformPortfolio/SitePages/Team-Members.aspx)

## Features
- Displays team member profile cards
- Color coded avatar initials
- Shows name, role, department and email
- Responsive grid layout

## Tech Stack
- SharePoint Framework (SPFx) 1.18
- React
- TypeScript
- SCSS Modules
- SharePoint Online / Microsoft 365

## Getting Started

### Prerequisites
- Node.js v18
- SharePoint Online tenant

### Run Locally
npm install
gulp serve

### Deploy
gulp bundle --ship
gulp package-solution --ship

## References

- [Getting started with SharePoint Framework](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-developer-tenant)
- [Building for Microsoft teams](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/build-for-teams-overview)
- [Use Microsoft Graph in your solution](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/using-microsoft-graph-apis)
- [Publish SharePoint Framework applications to the Marketplace](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/publish-to-marketplace-overview)
- [Microsoft 365 Patterns and Practices](https://aka.ms/m365pnp) - Guidance, tooling, samples and open-source controls for your Microsoft 365 development
