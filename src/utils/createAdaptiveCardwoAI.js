// function createAnswerJSONwoAI(answer, sourcesList, formattedLinks) {
//   return {
//     type: "AdaptiveCard",
//     $schema: "https://adaptivecards.io/schemas/adaptive-card.json",
//     version: "1.6",
//     body: [
//       {
//         type: "TextBlock",
//         text: answer,
//         spacing: "ExtraLarge",
//         wrap: true,
//         horizontalAlignment: "Left",
//       },
//       {
//         type: "Container",
//         items: [
//           {
//             type: "ColumnSet",
//             columns: [
//               {
//                 type: "Column",
//                 width: "20px",
//                 items: [
//                   {
//                     type: "TextBlock",
//                     text: "No.",
//                     wrap: true,
//                     size: "Small",
//                     color: "Accent",
//                     isSubtle: true,
//                     weight: "Bolder",
//                   },
//                 ],
//               },
//               {
//                 type: "Column",
//                 width: "300px",
//                 items: [
//                   {
//                     type: "TextBlock",
//                     text: "Sources",
//                     wrap: true,
//                     size: "Small",
//                     color: "Accent",
//                     isSubtle: true,
//                     weight: "Bolder",
//                     horizontalAlignment: "Left",
//                   },
//                 ],
//                 horizontalAlignment: "Left",
//               },
//               {
//                 type: "Column",
//                 width: "100px",
//                 items: [
//                   {
//                     type: "TextBlock",
//                     text: "Issue Date",
//                     wrap: true,
//                     isSubtle: true,
//                     color: "Accent",
//                     size: "Small",
//                     weight: "Bolder",
//                     spacing: "None",
//                     horizontalAlignment: "Left",
//                   },
//                 ],
//                 rtl: false,
//               },
//             ],
//             spacing: "Medium",
//           },
//           {
//             type: "ColumnSet",
//             columns: [
//               {
//                 type: "Column",
//                 width: "20px",
//                 items: sourcesList.map((source, index) => ({
//                   type: "TextBlock",
//                   text: index + 1,
//                   wrap: true,
//                   isSubtle: true,
//                   weight: "Lighter",
//                   size: "Small",
//                   height: "stretch",
//                 })),
//               },
//               {
//                 type: "Column",
//                 width: "300px",
//                 verticalContentAlignment: "Bottom",
//                 items: sourcesList.map((source) => ({
//                   type: "ColumnSet",
//                   columns: [
//                     {
//                       type: "Column",
//                       width: source.link[0].includes(".xlsx") ? "19px" : "20px",
//                       items: [
//                         {
//                           type: "Image",
//                           url: source.link[0].includes(".xlsx")
//                             ? "https://www.nicepng.com/png/detail/990-9907356_microsoft-excel-icon-microsoft-excel.png"
//                             : "https://cdn.icon-icons.com/icons2/2107/PNG/512/file_type_pdf_icon_130274.png",
//                         },
//                       ],
//                       verticalContentAlignment: "Center",
//                     },
//                     {
//                       type: "Column",
//                       width: "stretch",
//                       items: [
//                         {
//                           type: "TextBlock",
//                           text: source.source,
//                           wrap: true,
//                           size: "Small",
//                           weight: "Lighter",
//                           height: "stretch",
//                           spacing: "None",
//                           horizontalAlignment: "Left",
//                         },
//                       ],
//                       verticalContentAlignment: "Bottom",
//                     },
//                   ],
//                   height: "stretch",
//                 })),
//               },
//               {
//                 type: "Column",
//                 width: "100px",
//                 items: sourcesList.map((source) => ({
//                   type: "TextBlock",
//                   text: source.date,
//                   wrap: true,
//                   isSubtle: true,
//                   weight: "Lighter",
//                   size: "Small",
//                   height: "stretch",
//                 })),
//               },
//             ],
//             separator: true,
//           },
//         ],
//         spacing: "Large",
//       },
//     ],
//   };
// }

function createAnswerJSONwoAI(answer, sourcesList, formattedLinks) {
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
                minWidth: "20px",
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
                width: "stretch",
                minWidth: "stretch",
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
                width: "100px",
                minWidth: "100px",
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
                minWidth: "20px",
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
                width: "stretch",
                minWidth: "stretch",
                verticalContentAlignment: "Bottom",
                items: sourcesList.map((source) => ({
                  type: "ColumnSet",
                  columns: [
                    {
                      type: "Column",
                      width: source.link[0].includes(".xlsx") ? "19px" : "20px",
                      items: [
                        {
                          type: "Image",
                          url: source.link[0].includes(".xlsx")
                            ? "https://www.nicepng.com/png/detail/990-9907356_microsoft-excel-icon-microsoft-excel.png"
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
                width: "100px",
                minWidth: "100px",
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
    ],
  };
}

function createAnswerWoSourceJSONV3woAI(answer) {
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
    ],
  };
}

module.exports.createAnswerJSONwoAI = createAnswerJSONwoAI;
module.exports.createAnswerWoSourceJSONV3woAI = createAnswerWoSourceJSONV3woAI;
