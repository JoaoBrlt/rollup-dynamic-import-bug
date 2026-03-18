import type { DocNode } from "@atlaskit/adf-schema";

export const document: DocNode = {
  type: "doc",
  version: 1,
  content: [
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "5bf7559f2478",
      },
      content: [
        {
          text: "Section 1 - Text Colors",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "a62de915a673",
      },
      content: [
        {
          text: "The ocean is ",
          type: "text",
        },
        {
          text: "blue",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#4c9aff",
              },
            },
          ],
        },
        {
          text: ", the forest is ",
          type: "text",
        },
        {
          text: "green",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#36b37e",
              },
            },
          ],
        },
        {
          text: ", the reef is ",
          type: "text",
        },
        {
          text: "teal",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#00b8d9",
              },
            },
          ],
        },
        {
          text: ", the sun is ",
          type: "text",
        },
        {
          text: "yellow",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#ffc400",
              },
            },
          ],
        },
        {
          text: ", danger is ",
          type: "text",
        },
        {
          text: "red",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#ff5630",
              },
            },
          ],
        },
        {
          text: ", royalty is ",
          type: "text",
        },
        {
          text: "purple",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#6554c0",
              },
            },
          ],
        },
        {
          text: ", and the rest is ",
          type: "text",
        },
        {
          text: "gray",
          type: "text",
          marks: [
            {
              type: "textColor",
              attrs: {
                color: "#97a0af",
              },
            },
          ],
        },
        {
          text: ".",
          type: "text",
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "66896d6e5c1c",
      },
      content: [
        {
          text: "Section 2 - Text Formatting",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "bde6cb533f28",
      },
      content: [
        {
          text: "This sentence is ",
          type: "text",
        },
        {
          text: "bold",
          type: "text",
          marks: [
            {
              type: "strong",
            },
          ],
        },
        {
          text: ", this one is ",
          type: "text",
        },
        {
          text: "italic",
          type: "text",
          marks: [
            {
              type: "em",
            },
          ],
        },
        {
          text: ", this is ",
          type: "text",
        },
        {
          text: "underlined",
          type: "text",
          marks: [
            {
              type: "underline",
            },
          ],
        },
        {
          text: ", this is ",
          type: "text",
        },
        {
          text: "strikethrough",
          type: "text",
          marks: [
            {
              type: "strike",
            },
          ],
        },
        {
          text: ", this is ",
          type: "text",
        },
        {
          text: "inline code",
          type: "text",
          marks: [
            {
              type: "code",
            },
          ],
        },
        {
          text: ", water is H",
          type: "text",
        },
        {
          text: "2",
          type: "text",
          marks: [
            {
              type: "subsup",
              attrs: {
                type: "sub",
              },
            },
          ],
        },
        {
          text: "O, and E=MC",
          type: "text",
        },
        {
          text: "2",
          type: "text",
          marks: [
            {
              type: "subsup",
              attrs: {
                type: "sup",
              },
            },
          ],
        },
        {
          text: ".",
          type: "text",
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "2db16cdec452",
      },
      content: [
        {
          text: "Section 3 - Text Alignment",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "06595975f55f",
      },
      content: [
        {
          text: "This line is aligned to the left margin.",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "033da9aa9b56",
      },
      marks: [
        {
          type: "alignment",
          attrs: {
            align: "center",
          },
        },
      ],
      content: [
        {
          text: "This line sits perfectly in the middle.",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "33ab0bbf2d15",
      },
      marks: [
        {
          type: "alignment",
          attrs: {
            align: "end",
          },
        },
      ],
      content: [
        {
          text: "This line is pushed to the right edge.",
          type: "text",
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "4b133a4cb32e",
      },
      content: [
        {
          text: "Section 4 - Links",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "087dc8a7f3dc",
      },
      content: [
        {
          text: "Learn more about typography on ",
          type: "text",
        },
        {
          text: "MDN Web Docs",
          type: "text",
          marks: [
            {
              type: "link",
              attrs: {
                href: "https://developer.mozilla.org",
              },
            },
          ],
        },
        {
          text: ".",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "873f9ea2e4ab",
      },
      content: [
        {
          text: "Visit the ",
          type: "text",
        },
        {
          text: "W3C",
          type: "text",
          marks: [
            {
              type: "link",
              attrs: {
                href: "https://www.w3.org/",
              },
            },
          ],
        },
        {
          text: " for web standards.",
          type: "text",
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "cde567c554aa",
      },
      content: [
        {
          text: "Section 5 - Bulleted List",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "14a23963c741",
      },
      content: [
        {
          text: '"Why good typography matters:"',
          type: "text",
          marks: [
            {
              type: "strong",
            },
          ],
        },
      ],
    },
    {
      type: "bulletList",
      attrs: {
        localId: "83293c462777",
      },
      content: [
        {
          type: "listItem",
          attrs: {
            localId: "997a38f339cd",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "745578b3ea2c",
              },
              content: [
                {
                  text: "It improves readability and comprehension",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "2ef97b69e377",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "10fdbb30f86d",
              },
              content: [
                {
                  text: "It establishes visual hierarchy",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "2190de110e1f",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "0dd696713e87",
              },
              content: [
                {
                  text: "It guides the reader's eye through content",
                  type: "text",
                },
              ],
            },
            {
              type: "bulletList",
              attrs: {
                localId: "c278ab679ad6",
              },
              content: [
                {
                  type: "listItem",
                  attrs: {
                    localId: "d7e51814cc3a",
                  },
                  content: [
                    {
                      type: "paragraph",
                      attrs: {
                        localId: "8e46e437d512",
                      },
                      content: [
                        {
                          text: "Nested: font size plays a key role",
                          type: "text",
                        },
                      ],
                    },
                  ],
                },
                {
                  type: "listItem",
                  attrs: {
                    localId: "3269bc7b5391",
                  },
                  content: [
                    {
                      type: "paragraph",
                      attrs: {
                        localId: "f5953ddb95a9",
                      },
                      content: [
                        {
                          text: "Nested: line height affects flow",
                          type: "text",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "6c2c2ae8e73f",
      },
      content: [
        {
          text: "Section 6 - Numbered List",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "9560c404767e",
      },
      content: [
        {
          text: '"Steps to choose a typeface:"',
          type: "text",
          marks: [
            {
              type: "strong",
            },
          ],
        },
      ],
    },
    {
      type: "orderedList",
      attrs: {
        localId: "6477b213da4a",
        order: 1,
      },
      content: [
        {
          type: "listItem",
          attrs: {
            localId: "69d064607b7c",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "3dc41828dfc2",
              },
              content: [
                {
                  text: "Define the purpose of your text",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "b9dd79894f5e",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "6592daae0680",
              },
              content: [
                {
                  text: "Consider your audience and platform",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "d6dd79b211a7",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "5559430cffd6",
              },
              content: [
                {
                  text: "Test legibility at multiple sizes",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "0720a0d0dc02",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "23446e2b780b",
              },
              content: [
                {
                  text: "Pair with a complementary secondary font",
                  type: "text",
                },
              ],
            },
          ],
        },
        {
          type: "listItem",
          attrs: {
            localId: "39601fda5704",
          },
          content: [
            {
              type: "paragraph",
              attrs: {
                localId: "33014e5dc0f0",
              },
              content: [
                {
                  text: "Validate accessibility contrast ratios",
                  type: "text",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "ba54adb56285",
      },
      content: [
        {
          text: "Section 7 - Task List",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "8769ef27b838",
      },
      content: [
        {
          text: '"Typography audit checklist:"',
          type: "text",
          marks: [
            {
              type: "strong",
            },
          ],
        },
      ],
    },
    {
      type: "taskList",
      attrs: {
        localId: "ea18bd15-ada6-4294-b588-c497d8c98c7b",
      },
      content: [
        {
          type: "taskItem",
          attrs: {
            state: "DONE",
            localId: "e0b3f9ff-5156-4f4a-98e4-aa2b9011b955",
          },
          content: [
            {
              text: " Verify heading hierarchy (H1 → H6)",
              type: "text",
            },
          ],
        },
        {
          type: "taskItem",
          attrs: {
            state: "DONE",
            localId: "deb5a29f-51a6-42c9-b402-71ccae01d6e9",
          },
          content: [
            {
              text: " Check body text line length (45–75 chars)",
              type: "text",
            },
          ],
        },
        {
          type: "taskItem",
          attrs: {
            state: "TODO",
            localId: "a4585791-fe62-4efb-8a03-b57ef47c9858",
          },
          content: [
            {
              text: " Test on mobile viewports",
              type: "text",
            },
          ],
        },
        {
          type: "taskItem",
          attrs: {
            state: "TODO",
            localId: "f8fe7171-c80f-491e-95ce-8192bb67ff54",
          },
          content: [
            {
              text: " Confirm color contrast meets WCAG AA",
              type: "text",
            },
          ],
        },
        {
          type: "taskItem",
          attrs: {
            state: "TODO",
            localId: "5021fecd-9086-4efb-bddb-902aad4a92d5",
          },
          content: [
            {
              text: " Review font loading performance",
              type: "text",
            },
          ],
        },
      ],
    },
    {
      type: "heading",
      attrs: {
        level: 1,
        localId: "133434b18519",
      },
      content: [
        {
          text: "Section 8 - Table",
          type: "text",
        },
      ],
    },
    {
      type: "paragraph",
      attrs: {
        localId: "4f49eaf2ad11",
      },
      content: [
        {
          text: '"Font pairing suggestions:"',
          type: "text",
          marks: [
            {
              type: "strong",
            },
          ],
        },
      ],
    },
    {
      type: "table",
      attrs: {
        layout: "default",
        width: 760,
        localId: "ca97bdc7-3639-4026-806e-7b3ae3030021",
      },
      content: [
        {
          type: "tableRow",
          content: [
            {
              type: "tableHeader",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "c2f20acec3cf",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "0386d14f17a7",
                  },
                  content: [
                    {
                      text: "Heading Font",
                      type: "text",
                      marks: [
                        {
                          type: "strong",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "tableHeader",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "f8cde16bf541",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "9c450b6990a3",
                  },
                  content: [
                    {
                      text: "Body Font",
                      type: "text",
                      marks: [
                        {
                          type: "strong",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "tableHeader",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "9f5dc5d3cc6e",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "f76a3de4358d",
                  },
                  content: [
                    {
                      text: "Best For",
                      type: "text",
                      marks: [
                        {
                          type: "strong",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "tableRow",
          content: [
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "9da375f8b3b9",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "38574b7117c7",
                  },
                  content: [
                    {
                      text: "Playfair Display",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "9a7b9523dc19",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "49bcd6fe6c15",
                  },
                  content: [
                    {
                      text: "Source Serif Pro",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "0cb1882f2fd7",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "75088f8920a1",
                  },
                  content: [
                    {
                      text: "Editorial / Blog",
                      type: "text",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "tableRow",
          content: [
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "8e6608bc99c1",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "d1736fb4c425",
                  },
                  content: [
                    {
                      text: "Inter",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "dd4bc09ca4c2",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "de4dcd172612",
                  },
                  content: [
                    {
                      text: "Inter",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "984f6b7deab8",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "1f4cb259bc82",
                  },
                  content: [
                    {
                      text: "SaaS / Dashboard",
                      type: "text",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "tableRow",
          content: [
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "f2b3bfe0207b",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "0d7ff0b0b2ef",
                  },
                  content: [
                    {
                      text: "Merriweather",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "7a90f48efdf8",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "162b724c702a",
                  },
                  content: [
                    {
                      text: "Open Sans",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "9c81d40aef9c",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "66d2e3900859",
                  },
                  content: [
                    {
                      text: "News / Magazine",
                      type: "text",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "tableRow",
          content: [
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "a5bca96c596b",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "47ec44d9f72f",
                  },
                  content: [
                    {
                      text: "Space Grotesk",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "1729fa2e3fd8",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "ab734210f0e4",
                  },
                  content: [
                    {
                      text: "IBM Plex Mono",
                      type: "text",
                    },
                  ],
                },
              ],
            },
            {
              type: "tableCell",
              attrs: {
                colspan: 1,
                rowspan: 1,
                localId: "be40f7d0431c",
              },
              content: [
                {
                  type: "paragraph",
                  attrs: {
                    localId: "2fcfd6fe0907",
                  },
                  content: [
                    {
                      text: "Developer Docs",
                      type: "text",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
