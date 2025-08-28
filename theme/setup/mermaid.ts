import { defineMermaidSetup } from '@slidev/types'

export default defineMermaidSetup(() => {
  return {
    theme: 'base',
    themeVariables: {
      // Primary colors
      primaryColor: '#037d9b',
      primaryTextColor: '#285c7a',
      primaryBorderColor: '#285c7a',
      
      // Secondary colors
      secondaryColor: '#deac1e',
      tertiaryColor: '#dbe3e7',
      
      // Background colors
      background: '#ffffff',
      mainBkg: '#ffffff',
      secondBkg: '#ededed',
      tertiaryBkg: '#f8f9fa',
      
      // Text colors
      darkTextColor: '#222222',
      textColor: '#585858',
      
      // Border and line colors
      lineColor: '#ababab',
      
      // Node colors
      cScale0: '#037d9b',
      cScale1: '#285c7a',
      cScale2: '#5b788b',
      cScale3: '#dbe3e7',
      cScale4: '#deac1e',
      
      // Git colors
      git0: '#037d9b',
      git1: '#285c7a',
      git2: '#5b788b',
      git3: '#deac1e',
      git4: '#dbe3e7',
      
      // Pie chart colors
      pie1: '#037d9b',
      pie2: '#285c7a',
      pie3: '#5b788b',
      pie4: '#deac1e',
      pie5: '#dbe3e7',
      
      // Journey colors
      fillType0: '#037d9b',
      fillType1: '#285c7a',
      fillType2: '#5b788b',
      fillType3: '#deac1e',
      fillType4: '#dbe3e7',
    },
    
    // Dark mode theme
    darkMode: true,
    
    // Additional configuration
    flowchart: {
      useMaxWidth: true,
      htmlLabels: true,
      curve: 'basis',
      padding: 20,
    },
    
    sequence: {
      useMaxWidth: true,
      rightAngles: false,
      showSequenceNumbers: true,
      actorMargin: 50,
      width: 150,
      height: 65,
      boxMargin: 10,
      boxTextMargin: 5,
      noteMargin: 10,
      messageMargin: 35,
    },
    
    gantt: {
      useMaxWidth: true,
      leftPadding: 75,
      gridLineStartPadding: 35,
      fontSize: 11,
      sectionFontSize: 11,
      numberSectionStyles: 4,
    }
  }
})