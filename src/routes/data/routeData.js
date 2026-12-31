import { routesPostgresqlGuides } from "../../contents/sql/PostgresqlGuide"
import { javascriptRoute } from "./javascriptRoute"
import { pythonRoute } from "./pythonRoute"

const routeData = {
    ...pythonRoute,
    ...javascriptRoute,
    html: {
        text: 'HTML',
        libraries: {},
    },
    css: {
        text: 'CSS',
        libraries: {
            vanilla: {
                text: "Vanilla CSS",
                guideCode: "vanillacssguide",
                titles: {
                    1: "Combinators",
                    2: "Pseudo-classes",
                    3: "Positioning",
                    4: "Overflow Properties",
                    5: "Grid",
                    6: "Transformations",
                },
            },
            tailwind: {
                text: "Tailwind",
                guideCode: "tailwindguide",
                titles: {
                    1: "Installation and Setup",
                }
            }
        }
    },
    git: {
        text: 'Git',
        libraries: {
            base: {
                text: "Git",
                guideCode: "gitguide",
                titles: {
                    1: "Git Commands",
                    2: "Message Convention",
                    3: "Git Ignore",
                    4: "Deleting Commit",
                    5: "Create Branch",
                    6: "Merge Branch",
                    7: "Deleting Branch",
                }
            },
        },
    },
    sql: {
        text: 'SQL',
        libraries: {
            postgresql: {
                text: "PostgreSQL",
                guideCode: "postgresqlguide",
                titles: {
                    ...getTitles(routesPostgresqlGuides)
                }
            },
        },
    },
}

export const languages = Object.keys(routeData)

export function languageRoute(language) {
    const route = routeData[language] ?? null

    const libraries = route?.libraries ?? {}
    const libraryList = Object.keys(libraries)
    const initGuideCode = libraries[libraryList[0]]?.guideCode

    function validateLib(library) {
        if (!route) return false
        if (!libraryList.includes(library)) return false

        return true
    }

    function getLibraryData(library) {
        if (!validateLib(library)) return null
        
        return routeData[language].libraries[library] ?? null
    }

    function getGuideCode(library) {
        const validated = validateLib(library)
        if (!validated) return null

        return routeData[language].libraries[library].guideCode
    }

    function getLibTitles(library) {
        if (!validateLib(library)) return null
        return structuredClone(getLibraryData(library).titles)
    }

    function getProjects(library) {
        if (!validateLib(library)) return null
        return structuredClone(getLibraryData(library)?.projects) ?? {}
    }

    return {
        data: structuredClone(route),
        url: { 
            initUrl: `${libraryList[0]}/${initGuideCode}`,
            initLib: libraryList[0],
            initGuideCode: initGuideCode,
        },
        langTitle: route?.text,
        libraries: libraryList,
        libTitles: getLibTitles,
        libProjects: getProjects,
        libCode: getGuideCode,
        libData: getLibraryData,
    }
}

function getTitles(guideObj) {
    const ids = Object.keys(guideObj)

    return ids.reduce((acc, id) => {
        acc[id] = guideObj[id].title
        return acc
    }, {})
}