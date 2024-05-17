const profile = {
    name: 'profile',
    title: 'Profile',
    type: 'document',
    fields: [
        {
            name: 'fullname',
            title: 'fullname',
            type: 'string'
        },

        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'name'}
        },

        {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true },
            fields: [
                {
                    name: 'alt',
                    title: 'Alt',
                    type: 'string'
                }

            ]
        },

        {
            name: 'bio',
            title: 'Bio',
            type: 'array',
            of: [{type: 'block'}]
        }

        
    ]

}

export default profile;