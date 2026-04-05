import React from "react";



//usage
// {/* Default — xl centered */}
// <Container>
//   <Navbar />
// </Container>

// {/* Narrow content like auth forms */}
// <Container maxWidth="md">
//   <LoginForm />
// </Container>

// {/* Full bleed section with inner padding */}
// <Container fluid>
//   <HeroBanner />
// </Container>

// {/* Semantic HTML */}
// <Container as="main" maxWidth="lg">
//   <EventGrid />
// </Container>

// {/* Nested — fluid outer, constrained inner */}
// <Container fluid className="bg-[#008080]/5">
//   <Container maxWidth="xl">
//     <FeaturedEvents />
//   </Container>
// </Container>

type MaxWidth = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: MaxWidth;
  fluid?: boolean;
  className?: string;
  as?: React.ElementType;
}

const maxWidthStyles: Record<MaxWidth, string> = {
  sm: "max-w-screen-sm",   // 640px
  md: "max-w-screen-md",   // 768px
  lg: "max-w-screen-lg",   // 1024px
  xl: "max-w-screen-xl",   // 1280px
  "2xl": "max-w-screen-2xl", // 1536px
  full: "max-w-full",
};

const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = "xl",
  fluid = false,
  className = "",
  as: Tag = "div",
}) => {
  return (
    <Tag
      className={[
        "w-full mx-auto",
        // Responsive padding — tighter on mobile, more generous on larger screens
        "px-4 sm:px-6 lg:px-8",
        // Max width — ignored when fluid
        fluid ? "" : maxWidthStyles[maxWidth],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
};

export default Container;