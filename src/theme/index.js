import { extendTheme, withDefaultColorScheme } from "@chakra-ui/react";

export const theme = extendTheme(
  {
    config: {
      initialColorMode: 'dark',
      useSystemColorMode: false,
      cssVarPrefix: 'chakra',
    },
    colors: {
      purple: {
        500: "#5F00D9",
      },
      p: {
        purple: "#5F00D9",
        black: "#171717",
      },
      black: {
        5: "#F3F3F7",
        10: "#EEEEF4",
        20: "#D8DDE2",
        40: "#BABAC4",
        60: "#797E82",
        80: "#535D66",
      },
      // Dark theme colors based on Figma design
      dark: {
        50: "#f7f7f8",
        100: "#e8e8ea",
        200: "#d1d1d5",
        300: "#b4b4bb",
        400: "#91919a",
        500: "#757580",
        600: "#5f5f6b",
        700: "#4e4e57",
        800: "#414149",
        900: "#38383f",
        950: "#1a1a1d", // Main dark background
      },
      // Light theme colors
      light: {
        50: "#fafafa",
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
        950: "#0a0a0a",
      },
      accent: {
        teal: "#00D4AA",
        purple: "#8B5CF6",
        orange: "#FF8A00",
      },
    },
    fonts: {
      heading: `Sora, sans-serif`,
      body: "Space Mono, monospace",
    },
    textStyles: {
      h1: {
        fontSize: {
          base: "30px",
          md: "32px",
        },
        color: "p.black",
        lineHeight: {
          base: "34px",
          md: "36px",
        },
      },
      h2: {
        fontSize: {
          base: "24px",
          md: "28px",
        },
        color: "p.black",
        lineHeight: { base: "28px", md: "32px" },
      },

      h3: {
        fontSize: {
          base: "22px",
          md: "24px",
          xl: "32px",
        },
        color: "p.black",

        lineHeight: { base: "26px", md: "28px", xl: "36px" },
      },

      h4: {
        fontSize: {
          base: "20px",
          md: "22px",
        },
        color: "p.black",

        lineHeight: { base: "24px", md: "26px" },
      },
      h5: {
        fontSize: {
          base: "18px",
          md: "20px",
        },
        color: "p.black",

        lineHeight: { base: "22px", md: "24px" },
      },
      h6: {
        fontSize: {
          base: "16px",
          md: "18px",
        },
        color: "p.black",

        lineHeight: { base: "20px", md: "22px" },
      },
    },

    fontSizes: {
      xs: "12px",
      sm: "14px",
      base: { base: "16px", md: "18px" },
      lg: { base: "18px", md: "20px" },
      xl: { base: "20px", md: "22px" },
      "2xl": { base: "22px", md: "24px" },
      "3xl": { base: "24px", md: "28px" },
      "4xl": { base: "30px", md: "32px" },
    },
    styles: {
      global: (props) => ({
        // styles for the `body`
        body: {
          color: props.colorMode === 'dark' ? 'white' : 'gray.800',
          fontFamily: "Space Mono, monospace",
          backgroundImage: "url('/bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
        },
        // Custom gradient backgrounds
        ".gradient-bg": {
          background: props.colorMode === 'dark' 
            ? "linear-gradient(135deg, rgba(0, 212, 170, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)"
            : "linear-gradient(135deg, rgba(0, 212, 170, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)",
        },
        ".card-gradient": {
          background: props.colorMode === 'dark'
            ? "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)"
            : "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)",
          backdropFilter: "blur(10px)",
          border: props.colorMode === 'dark' 
            ? "1px solid rgba(255, 255, 255, 0.1)"
            : "1px solid rgba(0, 0, 0, 0.2)",
        },
      }),
    },

    components: {
      Button: {
        baseStyle: {
          fontWeight: "bold",
          borderRadius: "10px",
          fontFamily: "Space Mono, monospace",
        },
        variants: {
          primary: {
            bg: "accent.teal",
            color: "white",
            _hover: {
              bg: "accent.teal",
              opacity: 0.8,
              transform: "translateY(-2px)",
            },
            _active: {
              transform: "translateY(0px)",
            },
          },
          secondary: {
            bg: "transparent",
            color: "white",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            _hover: {
              bg: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
            },
          },
        },
      },
      FormLabel: {
        baseStyle: {
          fontSize: "sm",
        },
      },
      Input: {
        variants: {
          outline: {
            field: {
              h: "38px",
              borderRadius: "8px",
              fontSize: "sm",
              pb: "0",
              _focus: {
                boxShadow: "0 0 0 1px #5F00D9",
              },
            },
          },
        },
      },
      Textarea: {
        variants: {
          outline: {
            h: "38px",
            borderRadius: "8px",
            fontSize: "sm",

            _focus: {
              boxShadow: "0 0 0 1px #5F00D9",
            },
          },
        },
      },
    },
  },
  withDefaultColorScheme({ colorScheme: "purple" })
);
