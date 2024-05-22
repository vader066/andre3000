const homeWelcomeText = {
    name: 'homeWelcomeText',
    title: 'Home Welcome Text',
    type: 'document',
    fields: [
        {
            name: 'topText',
            title: 'Top Text',
            type: 'string',
            
        },

        {
            name: 'bottomText',
            title: 'Bottom Text',
            type: 'string',
            
        },

        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'topText'}
        }


        
    ]

}

export default homeWelcomeText;