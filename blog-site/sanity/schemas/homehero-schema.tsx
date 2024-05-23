const homeHeroImages = {
    name: 'homeHeroImages',
    title: 'Home Hero Images',
    type: 'document',
    fields: [
        {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true },
            fields: [
                // {
                //     name: 'alt',
                //     title: 'Alt',
                //     type: 'string'
                // }

            ]
        },

        // {
        //     name: 'slug',
        //     title: 'Slug',
        //     type: 'slug',
        //     options: {source: '_id'}
        // }


        
    ]

}

export default homeHeroImages;