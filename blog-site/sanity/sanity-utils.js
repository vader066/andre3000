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

//home image gallery
export async function gethomeImages() {
    const client = createClient({
        projectId: 'g8t2kdxu',
        dataset: "production",
        apiVersion: "2024-05-17"
    })

    return client.fetch(
        groq`*[_type == "homeImages"] | order(_createdAt desc){

            _id,
            _createdAt,
            "slug": slug.current,
            "image": image.asset->url,
        }`
    )
}


//About Page data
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

// Text in image slider Hero
export async function getHomeWelcomeText() {
    const client = createClient({
        projectId: 'g8t2kdxu',
        dataset: "production",
        apiVersion: "2024-05-17"
    })

    return client.fetch(
        groq`*[_type == "homeWelcomeText"][0]{

            _id,
            _createdAt,
            topText,
            bottomText,
            "slug": slug.current,
        }`,
        // {},
        {next:{revalidate : 60}}
    )
}




// export const dynamic = "force-dynamic";


// const test = await getTest();
// console.log(test.fullname)