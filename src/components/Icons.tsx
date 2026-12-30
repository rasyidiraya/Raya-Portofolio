import React from 'react';
import {
  ArrowLeft as LucideArrowLeft,
  ArrowRight as LucideArrowRight,
  ArrowUpRight as LucideArrowUpRight,
  Home as LucideHome,
  LayoutGrid as LucideLayoutGrid,
  Mail as LucideMail,
  Plus as LucidePlus,
  User as LucideUser,
  X as LucideX,
} from 'lucide-react';

interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function ArrowUpRight({
  size = 18,
  className,
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <LucideArrowUpRight
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function ArrowRight({
  size = 18,
  className,
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <LucideArrowRight
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function ArrowLeft({
  size = 18,
  className,
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <LucideArrowLeft
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function PlusIcon({
  size = 16,
  className,
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <LucidePlus
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function CloseIcon({
  size = 16,
  className,
  strokeWidth = 1.9,
}: IconProps) {
  return (
    <LucideX
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function HomeIcon({
  size = 18,
  className,
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <LucideHome
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function GridIcon({
  size = 18,
  className,
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <LucideLayoutGrid
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function UserIcon({
  size = 18,
  className,
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <LucideUser
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}

export function MailIcon({
  size = 18,
  className,
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <LucideMail
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    />
  );
}
