const updatesWelcomeText = {
    name: 'updatesWelcomeText',
    title: 'Updates Welcome Text',
    type: 'document',
    fields: [
        {
            name: 'boldText',
            title: 'Bold Text',
            type: 'string',
            
        },

        {
            name: 'lightText',
            title: 'Light Text',
            type: 'string',
            
        },

        {
            name: 'linkText',
            title: 'Link Text',
            type: 'string',
            
        },

        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'boldText'}
        }


        
    ]

}

export default updatesWelcomeText;