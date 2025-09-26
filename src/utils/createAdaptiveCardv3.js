function createAnswerJSONV3(answer, sourcesList, formattedLinks) {
  return {
    type: "AdaptiveCard",
    $schema: "https://adaptivecards.io/schemas/adaptive-card.json",
    version: "1.6",
    body: [
      {
        type: "TextBlock",
        text: answer,
        spacing: "ExtraLarge",
        wrap: true,
        horizontalAlignment: "Left",
      },
      {
        type: "Container",
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "20px",
                items: [
                  {
                    type: "TextBlock",
                    text: "No.",
                    wrap: true,
                    size: "Small",
                    color: "Accent",
                    isSubtle: true,
                    weight: "Bolder",
                  },
                ],
              },
              {
                type: "Column",
                width: "300px",
                items: [
                  {
                    type: "TextBlock",
                    text: "Sources",
                    wrap: true,
                    size: "Small",
                    color: "Accent",
                    isSubtle: true,
                    weight: "Bolder",
                    horizontalAlignment: "Left",
                  },
                ],
                horizontalAlignment: "Left",
              },
              {
                type: "Column",
                width: "stretch",
                items: [
                  {
                    type: "TextBlock",
                    text: "Issue Date",
                    wrap: true,
                    isSubtle: true,
                    color: "Accent",
                    size: "Small",
                    weight: "Bolder",
                    spacing: "None",
                    horizontalAlignment: "Left",
                  },
                ],
                rtl: false,
              },
            ],
            spacing: "Medium",
          },
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "20px",
                items: sourcesList.map((source, index) => ({
                  type: "TextBlock",
                  text: index + 1,
                  wrap: true,
                  isSubtle: true,
                  weight: "Lighter",
                  size: "Small",
                  height: "stretch",
                })),
              },
              {
                type: "Column",
                width: "300px",
                verticalContentAlignment: "Bottom",
                items: sourcesList.map((source) => ({
                  type: "ColumnSet",
                  columns: [
                    {
                      type: "Column",
                      width: source.link[0].includes(".xlsx") ? "30px" : "20px",
                      items: [
                        {
                          type: "Image",
                          url: source.link[0].includes(".xlsx")
                            ? "https://pluspng.com/img-png/excel-logo-png-img-microsoft-excel-logo-in-svg-vector-or-png-file-format-3000x2000.png"
                            : "https://cdn.icon-icons.com/icons2/2107/PNG/512/file_type_pdf_icon_130274.png",
                        },
                      ],
                      verticalContentAlignment: "Center",
                    },
                    {
                      type: "Column",
                      width: "stretch",
                      items: [
                        {
                          type: "TextBlock",
                          text: source.source,
                          wrap: true,
                          size: "Small",
                          weight: "Lighter",
                          height: "stretch",
                          spacing: "None",
                          horizontalAlignment: "Left",
                        },
                      ],
                      verticalContentAlignment: "Bottom",
                    },
                  ],
                  height: "stretch",
                })),
              },
              {
                type: "Column",
                width: "stretch",
                items: sourcesList.map((source) => ({
                  type: "TextBlock",
                  text: source.date,
                  wrap: true,
                  isSubtle: true,
                  weight: "Lighter",
                  size: "Small",
                  height: "stretch",
                })),
              },
            ],
            separator: true,
          },
        ],
        spacing: "Large",
      },
      {
        type: "Container",
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "24px",
                items: [
                  {
                    type: "Image",
                    url: "https://th.bing.com/th/id/OIP.80_17yTSPd1x5ES9TiAilgAAAA?rs=1&pid=ImgDetMain=",
                    height: "15px",
                    width: "15px",
                    style: "person",
                    backgroundColor: "white",
                  },
                ],
                verticalContentAlignment: "Center",
              },
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "TextBlock",
                    text: "Generative AI can make mistakes. Consider checking important information with the source document.",
                    wrap: true,
                    size: "Small",
                    weight: "Default",
                    horizontalAlignment: "Center",
                    color: "Default",
                  },
                ],
                verticalContentAlignment: "Center",
              },
            ],
            horizontalAlignment: "Center",
          },
        ],
        style: "emphasis",
        spacing: "Medium",
      },
    ],
  };
}

function createAnswerWoSourceJSONV3(answer) {
  return {
    type: "AdaptiveCard",
    $schema: "https://adaptivecards.io/schemas/adaptive-card.json",
    version: "1.3",
    body: [
      {
        type: "TextBlock",
        text: answer,
        spacing: "ExtraLarge",
        wrap: true,
        horizontalAlignment: "Left",
      },
      {
        type: "Container",
        items: [
          {
            type: "ColumnSet",
            columns: [
              {
                type: "Column",
                width: "24px",
                items: [
                  {
                    type: "Image",
                    url: "https://th.bing.com/th/id/OIP.80_17yTSPd1x5ES9TiAilgAAAA?rs=1&pid=ImgDetMain=",
                    height: "15px",
                    width: "15px",
                    style: "person",
                    backgroundColor: "white",
                  },
                ],
                verticalContentAlignment: "Center",
              },
              {
                type: "Column",
                width: "auto",
                items: [
                  {
                    type: "TextBlock",
                    text: "Generative AI can make mistakes. Consider checking important information with the source document.",
                    wrap: true,
                    size: "Small",
                    weight: "Default",
                    horizontalAlignment: "Center",
                    color: "Default",
                  },
                ],
                verticalContentAlignment: "Center",
              },
            ],
            horizontalAlignment: "Center",
          },
        ],
        style: "emphasis",
        spacing: "Medium",
      },
    ],
  };
}

module.exports.createAnswerJSONV3 = createAnswerJSONV3;
module.exports.createAnswerWoSourceJSONV3 = createAnswerWoSourceJSONV3;
