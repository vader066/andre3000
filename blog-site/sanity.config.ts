import { defineConfig } from "sanity";
import {structureTool} from "sanity/structure"
import profile from "./sanity/schema/project-schema";

const config = defineConfig({

    projectId: 'g8t2kdxu',
    dataset: "production",
    title: "Personal Fashion Blog",
    apiVersion: "2024-05-17",
    basePath: "/admin",
    plugins: [structureTool()],
    schema: {types: [profile]}


})

export default config;