## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Footer
# Accessible name of the navigation landmark that holds the Help and Feedback links on sign-in and sign-up pages
footer-nav-label-auth = Help and feedback
# Hidden name of the footer link to mozilla.org. A screen reader says it in place of the Mozilla logo.
footer-mozilla-link = { -brand-mozilla }
# Link to the Mozilla accounts help site
footer-help-link = Help
# Link to Mozilla Connect, a site where people share ideas and feedback about Mozilla products
footer-feedback-link = Feedback
# Link to the Mozilla privacy notice for websites
footer-privacy-notice = Privacy Notice
# Hidden label of the footer menu that changes the page language. A screen reader says it before the name of the current language.
footer-preferences-button-language = Language
# Hidden label of the footer menu that changes the colour theme. A screen reader says it before the current choice.
footer-preferences-button-theme = Theme
# Theme menu choice that follows the operating system setting. The text in parentheses is the theme the system is using now.
# Variables:
#   $currentTheme (String) - the theme the operating system is using: "light" or "dark"
footer-theme-system-default =
    { $currentTheme ->
        [dark] System default (Dark)
       *[light] System default (Light)
    }
