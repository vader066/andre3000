import { createClient, groq } from "next-sanity";

export async function getProfile() {
    const client = createClient({
        projectId: 'g8t2kdxu',
        dataset: "production",
        apiVersion: "2024-05-17"
    })

    return client.fetch(
        groq`*[_type == "profile"][0]{

            _id,
            _createdAt,
            fullname,
            "slug": slug.current,
            "image": image.asset->url,
            bio

        }`
    )
}