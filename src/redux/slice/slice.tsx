
import { createSelector, createSlice } from "@reduxjs/toolkit"

export interface Blogs {
    id:number 
    imgSrc:string
    imgAlt:string
    text:string
    detailes:string
    head:string
    btn1:string
    btn2?:string
    btn3?:string
    btn1Color?:string
    btn3Color?:string
    btn2Color?:string
    cssflex?:string
    cssGrid?:string
    textMAxWidth?:string

    description2?:string
    title1?:string
    image1?:string
    description3?:string
    description4?:string
    description5?:string
    description6?:string
    description7?:string
    title2?:string
    description8?:string
    description9?:string
    description10?:string
    image2?:string
    description11?:string

    Examples?:string

    Example1?:string
    description12?:string
    image3?:string
    description13?:string

    Example2?:string
    description14?:string
    image4?:string
    description15?:string

    Example3?:string
    description16?:string
    image5?:string
    description17?:string

    Example4?:string
    description18?:string
    image6?:string
    description19?:string

    Benefits?:string
    description20?:string
    li1?:string
    li2?:string
    li3?:string
    image7?:string
    description21?:string
    description22?:string

    head1?:string
    description23?:string

    description24?:string
    description25?:string
    image8?:string
    description26?:string

    image9?:string
    description27?:string
    description28?:string
    head2?:string
    description29?:string
}

export interface BlogsState {
    blogs :Array<Blogs>
    status:boolean
    selectedItem: Blogs | null 
    remainingBlogs: Array<Blogs>
    currentPage: number
    itemsPerPage: number
}

const initialState :BlogsState = {
    blogs : [
        {
            id : 1 ,
            imgSrc :"/assets/images/room.png" , 
            imgAlt:"room with two chair",
            detailes : "Olivia Rhye • 1 Jan 2023" , 
            head:"UX review presentations",
            text :"How do you create compelling presentations that wow your colleagues and impress your managers?", 
            btn1:"Design",
            btn2:"Research",
            btn3:"Presentation",
            cssflex:" gap-6 lg:gap-8",
            cssGrid:"myBP:col-span-1 myBP:row-span-2",
            textMAxWidth:"myBP:max-w-[592px]",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#EEF4FF] text-[#3538CD]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]",
            description2:"If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go.",
            title1:"Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
            image1:"/assets/images/image2.png",
            description3:"Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
            description4:"There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid.",
            description5:"Column grid involves dividing a page into vertical columns. UI elements and content are then aligned to these columns.",
            description6:"Modular grid extends the column grid further by adding rows to it. This intersection of columns and rows make up modules to which elements and content are aligned. Modular grids are great for ecommerce and listing pages, as rows are repeatable to accommodate browsing.",
            description7:"Hierarchical grid: Content is organized by importance using columns, rows, and modules. The most important elements and pieces of content take up the biggest pieces of the grid.",
            title2:"Breaking Down the Grid",
            description8:"Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins.",
            description9:"Columns: Columns take up most of the real estate in a grid. Elements and content are placed in columns. To adapt to any screen size, column widths are generally defined with percentages rather than fixed values and the number of columns will vary. For example, a grid on a mobile device might have 4 columns and a grid on a desktop might have 12 columns.",
            description10:"Gutters: The gutter is the space between columns that separates elements and content from different columns. Gutter widths are fixed values but can change based on different breakpoints. For example, wider gutters are appropriate for larger screens, whereas smaller gutters are appropriate for smaller screens like mobile.",
            image2:"/assets/images/Image3.png",
            description11:"Three elements make up any grid: (1) columns, (2) gutters, and (3) margins.",
            Examples:"Examples of Grids in Use",
            Example1:"Example 1: Hierarchical Grid",
            description12:"Our first example is from The New York Times. This screen utilizes a hierarchical grid to create a newspaper-like reading experience. At desktop screen size, two main columns make up the hierarchical grid. The most important news story takes up the most space in the grid, the left column, followed by secondary and tertiary stories, which take up the smaller column and modules on the right.",
            image3:"/assets/images/Image4.png",
            description13:"The New York Times uses a hierarchical grid to achieve its newspaper-like reading experience. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example2:"Example 2: Column Grid",
            description14:"Our second example is from Ritual.com, a vitamin company. This design uses a column grid to create an attractive visual experience. At this screen size, four consistently sized columns make up the grid structure and elements are aligned to and within these columns. The gutters, the spaces in between the columns, are also consistently sized and help the user visually separate the different products. The margins are independently sized and are the same between the left and right sides.",
            image4:"/assets/images/image5.png",
            description15:"Ritual’s four-column grid makes scanning products easy. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example3:"Example 3: Modular Grid",
            description16:"Our third example is from Behance, a design library. The site’s design uses a modular grid to create a pleasant browsing experience. At desktop size, rows are made up of 4 consistently sized modules. Horizontal gutters are slightly thicker than vertical gutters and the margins are consistently sized on the left and right of the design. Like in previous example, the gutters visually separate each element.",
            image5:"/assets/images/image6.png",
            description17:"Behance’s design uses a modular grid, which allows users to easily browse. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example4:"Example 4: Breaking the Grid",
            description18:"Our last example is Shrine from Google’s Material Studies. This design uses a column grid, as we can see based on the left navigation, which is 2 columns wide. Look closely and you will see that some product images settle to the margins, while others do not. Breaking the grid like this makes it challenging to focus or quickly scan product images and calls more attention to some products over others. It is okay to break the grid every so often, as long as you have a valid reason for it.",
            image6:"/assets/images/Image7.png",
            description19:"Breaking the grid produces a chaotic browsing experience for users. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Benefits:"Benefits of the Grid",
            description20:"Using a grid benefits both end users and the designers alike:",
            li1:"Designers can quickly put together well-aligned interfaces.",
            li2:"Users can easily scan predictable grid-based interfaces.",
            li3:"A good grid is easy to adapt to various screen sizes and orientations. In fact, grid layouts are an essential component of responsive web design. Responsive design uses breakpoints to determine the screen size threshold at which the layout should change. For example, a desktop screen may have 12 grid columns, which may be stacked on mobile so that the resulting layout has only 4 columns.",
            image7:"/assets/images/Image8.png",
            description21:"At the mobile size, Behance’s one-column grid (left) was reflowed into a four-column grid structure (right).",
            description22:"Even more importantly, the grid is not a throw-away concept. It is used by both designers and developers alike. Be sure to communicate with your developers the grid structure used when creating the design, so they can implement it accordingly.",
            head1:"Choosing and Setting Up Your Grid",
            description23:"How you use and set up a grid is fundamental to creating well thought out layouts and experiences for your user.",
            description24:"Choose the right grid for your needs. Take time to think through what type of grid ­— column, modular, or hierarchical — best suits your needs. A hierarchical grid may be the best fit if one item on your page will always be more important than the surrounding elements. For example, hierarchical grids are great for online news platforms. If the content you need to display is highly variable, consider using a basic column or modular grid, as these provide lots of flexibility when designing. For example, elements and content can span across multiple columns or modules or just one to fit design needs.",
            description25:"Spend time setting up your grid. Once you have figured out what type of grid will work well for your needs, start setting it up. Determine the number of columns and the margin and gutter sizes relative to your screen sizes. You will most likely want to prepare for mobile, tablet, and desktop screens. A 12-column grid at laptop or desktop size is generally flexible enough for most design needs. The number of columns will decrease as your device size decreases. Wireframing tools like Sketch and Figma have quick and easy ways to set up and edit your grid, even after you have started designing.",
            image8:"/assets/images/image9.png",
            description26:"Easily set the number of columns, the gutter size, and margin size in Figma.",
            image9:"/assets/images/Image10.png",
            description27:"Always place content within columns, not gutters. The gutters should remain empty as you place elements on the grid in order to clearly separate and align content and elements.",
            description28:"Consider using an 8px grid system. For most common devices, the screen size in pixels is a multiple of 8. Keeping grid-component values at a multiple of 8 will generally make it easier to scale and implement a grid.",
            head2:"Conclusion",
            description29:"Grids not only provide designers a structure on which to base layouts, but they also improve readability and scannability for end users. Use a good grid system that easily adapts to various screen sizes.",
        },
        {
            id : 2 ,
            imgSrc :"/assets/images/meeting.png" , 
            imgAlt:"meeting",
            detailes : "Phoenix Baker • 1 Jan 2023" , 
            head:"Migrating to Linear 101",
            text :"Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...", 
            btn1:"Design",
            btn2:"Research",
            cssflex:" gap-6",
            cssGrid:"myBP:col-start-2 myBP:row-start-1",
            textMAxWidth:"myBP:max-w-xs",
            btn1Color:"bg-[#ECFDF3] text-[#026AA2]",
            btn2Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 3,
            imgSrc :"/assets/images/laptop.png" , 
            imgAlt:"office",
            detailes : "Lana Steiner • 1 Jan 2023" , 
            head:"Building your API Stack",
            text :"The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag...", 
            btn1:"Design",
            btn2:"Research",
            cssflex:" gap-6",
            cssGrid:"myBP:col-start-2 myBP:row-start-2 ",
            textMAxWidth:"myBP:max-w-xs",
            btn1Color:"bg-[#ECFDF3] text-[#026AA2]",
            btn2Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 4,
            imgSrc :"/assets/images/explain.png" , 
            imgAlt:"explain",
            detailes : "Olivia Rhye • 1 Jan 2023" , 
            head:"Grid system for better Design User Interface",
            text :"A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.", 
            btn1:"Design",
            btn2:"Interface",
            cssflex:"  gap-6 lg:gap-8 myBP:justify-center",
            cssGrid:"myBP:col-span-2 myBP:row-start-3 myBP:row-span-2",
            textMAxWidth:"myBP:max-w-[592px]",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:" bg-[#FDF2FA] text-[#C11574]",
            description2:"If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go.",
            title1:"Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
            image1:"/assets/images/image2.png",
            description3:"Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
            description4:"There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid.",
            description5:"Column grid involves dividing a page into vertical columns. UI elements and content are then aligned to these columns.",
            description6:"Modular grid extends the column grid further by adding rows to it. This intersection of columns and rows make up modules to which elements and content are aligned. Modular grids are great for ecommerce and listing pages, as rows are repeatable to accommodate browsing.",
            description7:"Hierarchical grid: Content is organized by importance using columns, rows, and modules. The most important elements and pieces of content take up the biggest pieces of the grid.",
            title2:"Breaking Down the Grid",
            description8:"Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins.",
            description9:"Columns: Columns take up most of the real estate in a grid. Elements and content are placed in columns. To adapt to any screen size, column widths are generally defined with percentages rather than fixed values and the number of columns will vary. For example, a grid on a mobile device might have 4 columns and a grid on a desktop might have 12 columns.",
            description10:"Gutters: The gutter is the space between columns that separates elements and content from different columns. Gutter widths are fixed values but can change based on different breakpoints. For example, wider gutters are appropriate for larger screens, whereas smaller gutters are appropriate for smaller screens like mobile.",
            image2:"/assets/images/Image3.png",
            description11:"Three elements make up any grid: (1) columns, (2) gutters, and (3) margins.",
            Examples:"Examples of Grids in Use",
            Example1:"Example 1: Hierarchical Grid",
            description12:"Our first example is from The New York Times. This screen utilizes a hierarchical grid to create a newspaper-like reading experience. At desktop screen size, two main columns make up the hierarchical grid. The most important news story takes up the most space in the grid, the left column, followed by secondary and tertiary stories, which take up the smaller column and modules on the right.",
            image3:"/assets/images/Image4.png",
            description13:"The New York Times uses a hierarchical grid to achieve its newspaper-like reading experience. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example2:"Example 2: Column Grid",
            description14:"Our second example is from Ritual.com, a vitamin company. This design uses a column grid to create an attractive visual experience. At this screen size, four consistently sized columns make up the grid structure and elements are aligned to and within these columns. The gutters, the spaces in between the columns, are also consistently sized and help the user visually separate the different products. The margins are independently sized and are the same between the left and right sides.",
            image4:"/assets/images/image5.png",
            description15:"Ritual’s four-column grid makes scanning products easy. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example3:"Example 3: Modular Grid",
            description16:"Our third example is from Behance, a design library. The site’s design uses a modular grid to create a pleasant browsing experience. At desktop size, rows are made up of 4 consistently sized modules. Horizontal gutters are slightly thicker than vertical gutters and the margins are consistently sized on the left and right of the design. Like in previous example, the gutters visually separate each element.",
            image5:"/assets/images/image6.png",
            description17:"Behance’s design uses a modular grid, which allows users to easily browse. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Example4:"Example 4: Breaking the Grid",
            description18:"Our last example is Shrine from Google’s Material Studies. This design uses a column grid, as we can see based on the left navigation, which is 2 columns wide. Look closely and you will see that some product images settle to the margins, while others do not. Breaking the grid like this makes it challenging to focus or quickly scan product images and calls more attention to some products over others. It is okay to break the grid every so often, as long as you have a valid reason for it.",
            image6:"/assets/images/Image7.png",
            description19:"Breaking the grid produces a chaotic browsing experience for users. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
            Benefits:"Benefits of the Grid",
            description20:"Using a grid benefits both end users and the designers alike:",
            li1:"Designers can quickly put together well-aligned interfaces.",
            li2:"Users can easily scan predictable grid-based interfaces.",
            li3:"A good grid is easy to adapt to various screen sizes and orientations. In fact, grid layouts are an essential component of responsive web design. Responsive design uses breakpoints to determine the screen size threshold at which the layout should change. For example, a desktop screen may have 12 grid columns, which may be stacked on mobile so that the resulting layout has only 4 columns.",
            image7:"/assets/images/Image8.png",
            description21:"At the mobile size, Behance’s one-column grid (left) was reflowed into a four-column grid structure (right).",
            description22:"Even more importantly, the grid is not a throw-away concept. It is used by both designers and developers alike. Be sure to communicate with your developers the grid structure used when creating the design, so they can implement it accordingly.",
            head1:"Choosing and Setting Up Your Grid",
            description23:"How you use and set up a grid is fundamental to creating well thought out layouts and experiences for your user.",
            description24:"Choose the right grid for your needs. Take time to think through what type of grid ­— column, modular, or hierarchical — best suits your needs. A hierarchical grid may be the best fit if one item on your page will always be more important than the surrounding elements. For example, hierarchical grids are great for online news platforms. If the content you need to display is highly variable, consider using a basic column or modular grid, as these provide lots of flexibility when designing. For example, elements and content can span across multiple columns or modules or just one to fit design needs.",
            description25:"Spend time setting up your grid. Once you have figured out what type of grid will work well for your needs, start setting it up. Determine the number of columns and the margin and gutter sizes relative to your screen sizes. You will most likely want to prepare for mobile, tablet, and desktop screens. A 12-column grid at laptop or desktop size is generally flexible enough for most design needs. The number of columns will decrease as your device size decreases. Wireframing tools like Sketch and Figma have quick and easy ways to set up and edit your grid, even after you have started designing.",
            image8:"/assets/images/image9.png",
            description26:"Easily set the number of columns, the gutter size, and margin size in Figma.",
            image9:"/assets/images/Image10.png",
            description27:"Always place content within columns, not gutters. The gutters should remain empty as you place elements on the grid in order to clearly separate and align content and elements.",
            description28:"Consider using an 8px grid system. For most common devices, the screen size in pixels is a multiple of 8. Keeping grid-component values at a multiple of 8 will generally make it easier to scale and implement a grid.",
            head2:"Conclusion",
            description29:"Grids not only provide designers a structure on which to base layouts, but they also improve readability and scannability for end users. Use a good grid system that easily adapts to various screen sizes.",
        },
            {
            id : 5 ,
            imgSrc :"/assets/images/mountains.png" , 
            imgAlt:"mountains",
            detailes : "Alec Whitten • 1 Jan 2023" , 
            head:"Bill Walsh leadership lessons",
            text :"Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?", 
            btn1:"Leadership",
            btn2:"Management",
            btn3:"Presentation",
            cssflex:" gap-8",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 6 ,
            imgSrc :"/assets/images/lesson.png" , 
            imgAlt:"lesson",
            detailes : "Demi WIlkinson • 1 Jan 2023" , 
            head:"PM mental models",
            text :"Mental models are simple expressions of complex processes or relationships.", 
            btn1:"Product",
            btn2:"Research",
            btn3:"Frameworks",
            cssflex:" gap-8",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F0F9FF] text-[#026AA2]",
            btn2Color:"bg-[#EEF4FF] text-[#3538CD]",
            btn3Color:" bg-[#FFF6ED] text-[#C4320A]"
        },        
        {
            id : 7 ,
            imgSrc :"/assets/images/office.png" , 
            imgAlt:"office",
            detailes : "Candice Wu • 1 Jan 2023" , 
            head:"What is Wireframing?",
            text :"Introduction to Wireframing and its Principles. Learn from the best in the industry.", 
            btn1:"Design",
            btn2:"Research",
            btn3:"Presentation",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#EEF4FF] text-[#3538CD]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 8 ,
            imgSrc :"/assets/images/designEducation.png" , 
            imgAlt:"designEducation",
            detailes : "Natali Craig • 1 Jan 2023" , 
            head:"How collaboration makes us better designers",
            text :"Collaboration can make our teams stronger, and our individual designs better.", 
            btn1:"Design",
            btn2:"Research",
            btn3:"Presentation",
            cssflex:" gap-8",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#EEF4FF] text-[#3538CD]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },        
        {
            id : 9 ,
            imgSrc :"/assets/images/designer.png" , 
            imgAlt:"designer",
            detailes : "Drew Cano • 1 Jan 2023" , 
            head:"Our top 10 Javascript frameworks to use",
            text :"JavaScript frameworks make development easy with extensive features and functionalities.", 
            btn1:"Software Development",
            btn2:"Tools",
            btn3:"SaaS",
            cssflex:" gap-8",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#ECFDF3] text-[#027A48]",
            btn2Color:"bg-[#FDF2FA] text-[#C11574]",
            btn3Color:" bg-[#FFF1F3] text-[#C01048]"
        },
        {
            id : 10 ,
            imgSrc :"/assets/images/community.png" , 
            imgAlt:"community",
            detailes : "Orlando Diggs • 1 Jan 2023" , 
            head:"Podcast: Creating a better CX Community",
            text :"Starting a community doesn’t need to be complicated, but how do you get started?", 
            btn1:"Podcasts",
            btn2:"Customer Success",
            btn3:"Presentation",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 11 ,
            imgSrc :"/assets/images/Image11.png" , 
            imgAlt:"laptop",
            detailes : "Monday, 15 May 2023" , 
            head:"Why user feedback is crucial for product success",
            text :"Listening to users helps refine products and align them with real needs, leading to higher satisfaction and engagement.  ", 
            btn1:"User Experience",
            btn2:"Product",
            btn3:"Feedback",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 12 ,
            imgSrc :"/assets/images/Image12.png" , 
            imgAlt:"ipad",
            detailes : "Friday, 10 Mar 2023" , 
            head:"The rise of low-code platforms in 2023",
            text :"Low-code tools enable faster prototyping and development, allowing teams to focus more on innovation and less on repetitive coding. ", 
            btn1:"Low-Code",
            btn2:"Development",
            btn3:"Innovation",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 13 ,
            imgSrc :"/assets/images/Image13.png" , 
            imgAlt:"pen",
            detailes : "Wednesday, 22 Nov 2023" , 
            head:"How AI is transforming the design process",
            text :"Artificial intelligence assists designers in generating ideas, automating tasks, and providing data-driven insights for better decisions.  ", 
            btn1:"AI",
            btn2:"Design Tools",
            btn3:"Automation",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 14 ,
            imgSrc :"/assets/images/Image14.png" , 
            imgAlt:"laptop",
            detailes : "Saturday, 8 Jul 2023" , 
            head:"Essential tools for remote design teams",
            text :"With remote work becoming standard, these tools help keep design teams aligned, collaborative, and productive from anywhere.  ", 
            btn1:"Remote Work",
            btn2:"Collaboration",
            btn3:"Tools",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 15 ,
            imgSrc :"/assets/images/Image15.png" , 
            imgAlt:"electonics",
            detailes : "Tuesday, 14 Feb 2023" , 
            head:"The importance of responsive web design in 2023",
            text :"Ensuring your website works seamlessly across all devices is no longer optional—it's essential for user retention and SEO.  ", 
            btn1:"Web Design",
            btn2:"SEO",
            btn3:"Mobile First",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 16 ,
            imgSrc :"/assets/images/Image16.png" , 
            imgAlt:"people",
            detailes : "Thursday, 30 Mar 2023" , 
            head:"How to conduct effective design sprints",
            text :"Design sprints help teams solve big problems quickly through prototyping and testing ideas with real users in just five days.  ", 
            btn1:"Design Sprints",
            btn2:"Prototyping",
            btn3:"Agile",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
            {
            id : 17 ,
            imgSrc :"/assets/images/Image17.png" , 
            imgAlt:"laptop",
            detailes : "Monday, 5 Jun 2023" , 
            head:"Top Python libraries for data visualization",
            text :"Python offers powerful libraries like Matplotlib and Seaborn that make complex data easy to understand through beautiful visualizations.  ", 
            btn1:"Data Science",
            btn2:"Python",
            btn3:"Visualization",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 18 ,
            imgSrc :"/assets/images/Image18.png" , 
            imgAlt:"laptop",
            detailes : "Sunday, 17 Sep 2023" , 
            head:"Why accessibility should be part of your design system",
            text :"Inclusive design ensures that digital products are usable by everyone, regardless of their abilities or disabilities.  ", 
            btn1:"Accessibility",
            btn2:"Inclusivity",
            btn3:" Design Systems",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 19 ,
            imgSrc :"/assets/images/Image11.png" , 
            imgAlt:"laptop",
            detailes : "Monday, 15 May 2023" , 
            head:"Why user feedback is crucial for product success",
            text :"Listening to users helps refine products and align them with real needs, leading to higher satisfaction and engagement.  ", 
            btn1:"User Experience",
            btn2:"Product",
            btn3:"Feedback",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 20 ,
            imgSrc :"/assets/images/mountains.png" , 
            imgAlt:"mountains",
            detailes : "Alec Whitten • 1 Jan 2023" , 
            head:"Bill Walsh leadership lessons",
            text :"Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?", 
            btn1:"Leadership",
            btn2:"Management",
            btn3:"Presentation",
            cssflex:" gap-8",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 21,
            imgSrc :"/assets/images/Image20.png" , 
            imgAlt:"cups",
            detailes : "Wednesday, 12 Apr 2023" , 
            head:"How to improve team communication in tech projects",
            text :"Clear communication reduces misunderstandings, speeds up development, and ensures everyone is working toward the same goals.  ", 
            btn1:"Communication",
            btn2:"Project Management",
            btn3:"Teamwork",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        },
        {
            id : 22 ,
            imgSrc :"/assets/images/Image19.png" , 
            imgAlt:"laptop",
            detailes : "Friday, 3 Nov 2023" , 
            head:"The future of cloud-based development environments",
            text :"Cloud IDEs allow developers to code from any device, simplifying setup and enhancing collaboration across distributed teams.  ", 
            btn1:"Cloud Computing",
            btn2:"Development",
            btn3:"DevOps",
            cssflex:" gap-8 ",
            textMAxWidth : "myBP:max-w-md",
            btn1Color:"bg-[#F9F5FF] text-[#6941C6]",
            btn2Color:"bg-[#F8F9FC] text-[#363F72]",
            btn3Color:" bg-[#FDF2FA] text-[#C11574]"
        }
    ],
    status:false,
    selectedItem: null,
    remainingBlogs: [],
    currentPage: 1,
    itemsPerPage: 6
}


const blogSlice = createSlice({
    name : "blogs" , 
    initialState , 
    reducers : {
        editStatus : (state , action) =>{
            state.status = action.payload
        },
        showItem : (state , action) =>{
            const id = action.payload
            const blogIndex = state.blogs.findIndex(item => item.id === id)
            if (blogIndex !== -1) {
                const foundItem = state.blogs[blogIndex]
                state.selectedItem = foundItem
                state.remainingBlogs = state.blogs.filter(item => item.id !== id)
            }
        },
        setCurrentPage: (state, action) => {
            state.currentPage = action.payload
        },
        nextPage: (state) => {
            const totalPages = Math.ceil((state.blogs.length - 4) / state.itemsPerPage)
            if (state.currentPage < totalPages) {
                state.currentPage += 1
            }
        },
        prevPage: (state) => {
            if (state.currentPage > 1) {
                state.currentPage -= 1
            }
        }
    }
})

const selectBlogs = (state: { blogs: BlogsState }) => state.blogs.blogs
const selectCurrentPage = (state: { blogs: BlogsState }) => state.blogs.currentPage
const selectItemsPerPage = (state: { blogs: BlogsState }) => state.blogs.itemsPerPage
const selectSelectedItem = (state: { blogs: BlogsState }) => state.blogs.selectedItem
const selectRemainingBlogs = (state: { blogs: BlogsState }) => state.blogs.remainingBlogs


export const recentBlogsHome = createSelector(
    [selectBlogs],
    (blogs) => {
        return blogs.slice(0, 4).map(({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color }) => 
            ({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color })
        )
    }
)


export const allBlogsHome = createSelector(
    [selectBlogs, selectCurrentPage, selectItemsPerPage],
    (blogs, currentPage, itemsPerPage) => {
        const startIndex = 4 + (currentPage - 1) * itemsPerPage
        const endIndex = startIndex + itemsPerPage
        const currentPageBlogs = blogs.slice(startIndex, endIndex)
        
        return currentPageBlogs.map(({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color }) => 
            ({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color })
        )
    }
)

export const newsLetter = createSelector(
    [selectBlogs],
    (blogs) => {
        return blogs.slice(4 , 7).map(({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color }) => 
            ({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color })
        )
    }
)

export const selectedItemFull = selectSelectedItem

export const remainingBlogsHome = createSelector(
    [selectBlogs, selectRemainingBlogs],
    (blogs, remainingBlogs) => {
        const blogsToUse = remainingBlogs && remainingBlogs.length > 0 ? remainingBlogs : blogs
        return blogsToUse.map(({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color }) => 
            ({ id, imgSrc, imgAlt, detailes, head, text, btn1, btn2, btn3, cssflex, cssGrid, textMAxWidth, btn1Color, btn2Color, btn3Color })
        )
    }
)

export const currentPage = selectCurrentPage

export const totalPages = createSelector(
    [selectBlogs, selectItemsPerPage],
    (blogs, itemsPerPage) => {
        return Math.ceil((blogs.length - 4) / itemsPerPage)
    }
)

export const { editStatus , showItem, setCurrentPage, nextPage, prevPage } = blogSlice.actions
export default blogSlice.reducer
