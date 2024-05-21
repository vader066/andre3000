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

export async function getTest() {
    const client = createClient({
        projectId: 'g8t2kdxu',
        dataset: "production",
        apiVersion: "2024-05-17"
    })

    return client.fetch(
        groq`*[_type == "test"][0]{

            _id,
            _createdAt,
            fullname,
            "slug": slug.current,
            "image": image.asset->url,
            bio

        }`,
        // {},
        {next:{revalidate : 60}}
    )
}


export async function getQuotes() {
    const client = createClient({
        projectId: 'g8t2kdxu',
        dataset: "production",
        apiVersion: "2024-05-17"
    })

    return client.fetch(
        groq`*[_type == "quotes"] | order(_createdAt desc)[$skip * $pageSize..($skip + $pageSize - 1)]{

            _id,
            _createdAt,
            text,
            "slug": slug.current

        }`,
        // {},
        // {next:{revalidate : 60}}
    )
}

// export const dynamic = "force-dynamic";


const test = await getTest();
console.log(test.fullname)