const photoshoot = {
    name: "photoshoot",
    title: "Photoshoot",
    type: "document",
    fields: [
      {
        name: "title",
        title: "Title",
        type: "string"
      },

      {
        name: "description",
        title: "Description",
        type: "text"
      },

      {
        name: "images",
        title: "Images",
        type: "array",
        of: [
          {
            type: "image",
            options: {
              hotspot: true
            }
          }
        ]
      }
    ]
  }

export default photoshoot;