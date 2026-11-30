import * as React from 'react';
import { cn } from '../lib/utils';
import { typography } from '../tokens';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'display' | 'title' | 'section' | 'card';
}

const headingSizeStyles: Record<NonNullable<HeadingProps['size']>, string> = {
  display: typography.display,
  title: typography.pageTitle,
  section: typography.sectionHeading,
  card: typography.cardHeading,
};

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ as = 'h2', size = 'section', className, children, ...props }, ref) => {
    const Component = as;

    return (
      <Component
        ref={ref}
        className={cn(headingSizeStyles[size], className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Heading.displayName = 'Heading';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div';
  variant?: 'body' | 'medium' | 'muted' | 'caption' | 'code';
}

const textVariantStyles: Record<NonNullable<TextProps['variant']>, string> = {
  body: typography.body,
  medium: typography.bodyMedium,
  muted: typography.supporting,
  caption: typography.caption,
  code: typography.code,
};

export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as = 'p', variant = 'body', className, children, ...props }, ref) => {
    const Component = as;

    return React.createElement(
      Component,
      { ref, className: cn(textVariantStyles[variant], className), ...props },
      children,
    );
  },
);

Text.displayName = 'Text';
