const quotes = {
    name: 'quotes',
    title: 'Quotes',
    type: 'document',
    fields: [
        {
            name: 'text',
            title: 'Text',
            type: 'string'
        },

        {
            name: 'number',
            title: 'Number',
            type: 'number'  //check for correct type
        },

        {
            name: 'highlight',
            title: 'Highlight',
            type: 'string' 
        },

        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'number'}
        },

            
    ]

}

export default quotes;