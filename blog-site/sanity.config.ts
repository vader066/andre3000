import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure"; 
import schemas from "./sanity/schemas";

const config = defineConfig({

    projectId: 'g8t2kdxu',
    dataset: "production",
    title: "Personal Fashion Blog",
    apiVersion: "2024-05-17",
    basePath: "/admin",
    plugins: [structureTool()],
    schema: {types: schemas}


})

export default config;