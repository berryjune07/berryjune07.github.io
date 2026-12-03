---
layout: post
title: "Derivatives and Antiderivatives of Trigonometric and Hyperbolic Functions"
subtitle: "cal5.2"
classification: "Calculus 5.2"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Trigonometric Functions

Each derivative is taken in the interior of the function's domain. In every antiderivative formula below, $C$ is an arbitrary constant on each connected interval of the integrand's domain.

<!--more-->

| $F(x)$ | $F^\prime(x)$ | $\dps\int F(x)\dd{x}$ |
|:--:|:--:|:--:|
| $\sin x$ | $\cos x$ | $-\cos x+C$ |
| $\cos x$ | $-\sin x$ | $\sin x+C$ |
| $\tan x$ | $\sec^2 x$ | $-\ln\abs{\cos x}+C$ |
| $\cot x$ | $-\csc^2 x$ | $\ln\abs{\sin x}+C$ |
| $\sec x$ | $\sec x\tan x$ | $\ln\abs{\sec x+\tan x}+C$ |
| $\csc x$ | $-\csc x\cot x$ | $\ln\abs{\csc x-\cot x}+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

The last four antiderivatives follow from the [logarithmic derivative](/mathematics/logarithmic-and-exponential-functions.html#differentiation-and-integration).

## Inverse Trigonometric Functions

To define the inverses, restrict each trigonometric function to a one-to-one branch.

### Branches and Derivatives

The range in the table is the chosen branch of the original function. Each derivative is taken in the interior of the inverse domain.

| Inverse $F(x)$ | Domain | Range | $F^\prime(x)$ |
|:--:|:--:|:--:|:--:|
| $\sin^{-1}x$ | $[-1,1]$ | $[-\pi/2,\pi/2]$ | $\dfrac{1}{\sqrt{1-x^2}}$ |
| $\cos^{-1}x$ | $[-1,1]$ | $[0,\pi]$ | $-\dfrac{1}{\sqrt{1-x^2}}$ |
| $\tan^{-1}x$ | $\mathbb{R}$ | $(-\pi/2,\pi/2)$ | $\dfrac{1}{1+x^2}$ |
| $\cot^{-1}x$ | $\mathbb{R}$ | $(0,\pi)$ | $-\dfrac{1}{1+x^2}$ |
| $\sec^{-1}x$ | $\abs{x}\ge1$ | $[0,\pi/2)\cup(\pi/2,\pi]$ | $\dfrac{1}{\abs{x}\sqrt{x^2-1}}$ |
| $\csc^{-1}x$ | $\abs{x}\ge1$ | $[-\pi/2,0)\cup(0,\pi/2]$ | $-\dfrac{1}{\abs{x}\sqrt{x^2-1}}$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

Apply the [derivative rule for inverse functions](/mathematics/inverse-functions-and-their-derivatives.html#derivatives-of-inverse-functions) on the interior of each branch. For $y=\sin^{-1}x$, we have $\sin y=x$ and $\cos y>0$ there, so

\\[
\odv{y}{x}=\frac{1}{\cos y}=\frac{1}{\sqrt{1-x^2}}.
\\]

For $y=\sec^{-1}x$, the chosen branch gives $\sec y$ and $\tan y$ the same sign wherever $\abs{x}>1$. Thus $\sec y\tan y=\abs{x}\sqrt{x^2-1}$, which accounts for the absolute value in the derivative.

### Integrating Inverse Trigonometric Functions

By [integration by parts](/mathematics/integration-by-substitution.html#integration-by-parts), taking $u=F(x)$ and $\d v=\d x$ gives

\\[
\int F(x)\dd{x}=xF(x)-\int xF^\prime(x)\dd{x}.
\\]

For $F(x)=\sin^{-1}x$, the remaining integral is $\int x/\sqrt{1-x^2}\dd{x}=-\sqrt{1-x^2}+C$. For the inverse secant and cosecant, the relevant identity is

\\[
\odv{}{x}\ln\bigl(\abs{x}+\sqrt{x^2-1}\bigr)
=\frac{x}{\abs{x}\sqrt{x^2-1}}
\qquad(\abs{x}>1).
\\]

| $F(x)$ | $\dps\int F(x)\dd{x}$ |
|:--:|:--:|
| $\sin^{-1}x$ | $x\sin^{-1}x+\sqrt{1-x^2}+C$ |
| $\cos^{-1}x$ | $x\cos^{-1}x-\sqrt{1-x^2}+C$ |
| $\tan^{-1}x$ | $x\tan^{-1}x-\dfrac12\ln(1+x^2)+C$ |
| $\cot^{-1}x$ | $x\cot^{-1}x+\dfrac12\ln(1+x^2)+C$ |
| $\sec^{-1}x$ | $x\sec^{-1}x-\ln\bigl(\abs{x}+\sqrt{x^2-1}\bigr)+C$ |
| $\csc^{-1}x$ | $x\csc^{-1}x+\ln\bigl(\abs{x}+\sqrt{x^2-1}\bigr)+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

### Antiderivatives Given by Inverse Trigonometric Functions

Reversing the derivative formulas gives $\int F^\prime(x)\dd{x}=F(x)+C$. With $a>0$, substitution gives the following scaled forms. Either entry in the last column is an antiderivative of the same integrand.

| Integrand | Interval condition | Antiderivatives |
|:--:|:--:|:--:|
| $\dfrac{1}{\sqrt{a^2-x^2}}$ | $\abs{x}<a$ | $\sin^{-1}(x/a)+C$ or $-\cos^{-1}(x/a)+C$ |
| $\dfrac{1}{a^2+x^2}$ | $x\in\mathbb R$ | $\dfrac1a\tan^{-1}(x/a)+C$ or $-\dfrac1a\cot^{-1}(x/a)+C$ |
| $\dfrac{1}{\abs{x}\sqrt{x^2-a^2}}$ | $\abs{x}>a$ | $\dfrac1a\sec^{-1}(x/a)+C$ or $-\dfrac1a\csc^{-1}(x/a)+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

If the last integrand has $x$ in place of $\abs{x}$, an antiderivative is $\sec^{-1}(\abs{x}/a)/a+C$.

## Hyperbolic Functions

### Definitions and Identities

Define the **hyperbolic sine** and **hyperbolic cosine** by

\\[
\sinh x=\frac{e^x-e^{-x}}{2},\qquad
\cosh x=\frac{e^x+e^{-x}}{2}.
\\]

The other hyperbolic functions are given by

\\[
\tanh x=\frac{\sinh x}{\cosh x},\qquad
\sech x=\frac{1}{\cosh x},
\\]

\\[
\coth x=\frac{\cosh x}{\sinh x},\qquad
\csch x=\frac{1}{\sinh x}\qquad(x\ne0).
\\]

From the exponential definitions,

\\[
\cosh^2 x-\sinh^2 x=1,\qquad
1-\tanh^2 x=\sech^2 x.
\\]

In particular, $(\cosh t,\sinh t)$ parametrizes the right branch of the unit hyperbola. The exponential law also gives

\\[
\sinh(x+y)=\sinh x\cosh y+\cosh x\sinh y,
\\]

\\[
\cosh(x+y)=\cosh x\cosh y+\sinh x\sinh y.
\\]

### Derivatives and Antiderivatives

Differentiating the exponential definitions gives $(\sinh x)^\prime=\cosh x$ and $(\cosh x)^\prime=\sinh x$. The quotient and reciprocal rules give the remaining derivatives.

| $F(x)$ | $F^\prime(x)$ | $\displaystyle\int F(x)\dd{x}$ |
|:--:|:--:|:--:|
| $\sinh x$ | $\cosh x$ | $\cosh x+C$ |
| $\cosh x$ | $\sinh x$ | $\sinh x+C$ |
| $\tanh x$ | $\sech^2 x$ | $\ln(\cosh x)+C$ |
| $\coth x$ | $-\csch^2 x$ | $\ln\abs{\sinh x}+C$ |
| $\sech x$ | $-\sech x\tanh x$ | $\tan^{-1}(\sinh x)+C$ |
| $\csch x$ | $-\csch x\coth x$ | $\ln\abs{\tanh(x/2)}+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

The antiderivatives hold on each interval where the integrand is defined. For the last two, use $1+\sinh^2 x=\cosh^2 x$ and $\tanh(x/2)=\coth x-\csch x$ for $x\ne0$, respectively.

## Inverse Hyperbolic Functions

### Logarithmic Forms and Derivatives

Restrict $\cosh$ and $\sech$ to $[0,\infty)$ before taking their inverses. The other four functions are one-to-one on their full domains. For each inverse $y=F(x)$, solving for $e^y$ gives the logarithmic form in the table. The derivatives hold in the interior of each inverse domain.

| Inverse $F(x)$ | Domain | Logarithmic form | $F^\prime(x)$ |
|:--:|:--:|:--:|:--:|
| $\sinh^{-1}x$ | $\mathbb{R}$ | $\ln(x+\sqrt{x^2+1})$ | $\dfrac{1}{\sqrt{1+x^2}}$ |
| $\cosh^{-1}x$ | $[1,\infty)$ | $\ln(x+\sqrt{x^2-1})$ | $\dfrac{1}{\sqrt{x^2-1}}$ |
| $\tanh^{-1}x$ | $(-1,1)$ | $\dfrac12\ln\left(\dfrac{1+x}{1-x}\right)$ | $\dfrac{1}{1-x^2}$ |
| $\coth^{-1}x$ | $\abs{x}>1$ | $\dfrac12\ln\left(\dfrac{x+1}{x-1}\right)$ | $\dfrac{1}{1-x^2}$ |
| $\sech^{-1}x$ | $(0,1]$ | $\ln\left(\dfrac{1+\sqrt{1-x^2}}{x}\right)$ | $-\dfrac{1}{x\sqrt{1-x^2}}$ |
| $\csch^{-1}x$ | $x\ne0$ | $\ln\left(\dfrac1x+\sqrt{1+x^{-2}}\right)$ | $-\dfrac{1}{\abs{x}\sqrt{1+x^2}}$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

For $y=\sinh^{-1}x$, the equation $e^{2y}-2xe^y-1=0$ gives $e^y=x+\sqrt{x^2+1}$, the positive root. The inverse derivative is $1/\cosh y=1/\sqrt{1+x^2}$. For $\cosh^{-1}$, the nonnegative branch requires $e^y\ge1$. The reciprocal functions can be inverted by first replacing the argument with $1/x$.

### Integrating Inverse Hyperbolic Functions

Use the same integration by parts formula. In particular, for $F(x)=\csch^{-1}x$,

\\[
xF^\prime(x)=-\frac{x}{\abs{x}\sqrt{1+x^2}}
=-\odv{}{x}\sinh^{-1}(\abs{x})
\qquad(x\ne0).
\\]

| $F(x)$ | $\dps\int F(x)\dd{x}$ |
|:--:|:--:|
| $\sinh^{-1}x$ | $x\sinh^{-1}x-\sqrt{1+x^2}+C$ |
| $\cosh^{-1}x$ | $x\cosh^{-1}x-\sqrt{x^2-1}+C$ |
| $\tanh^{-1}x$ | $x\tanh^{-1}x+\dfrac12\ln(1-x^2)+C$ |
| $\coth^{-1}x$ | $x\coth^{-1}x+\dfrac12\ln(x^2-1)+C$ |
| $\sech^{-1}x$ | $x\sech^{-1}x+\sin^{-1}x+C$ |
| $\csch^{-1}x$ | $x\csch^{-1}x+\sinh^{-1}(\abs{x})+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

### Antiderivatives Given by Inverse Hyperbolic Functions

For $a>0$, reversing the derivative formulas and using substitution gives

| Integrand | Interval condition | Antiderivative |
|:--:|:--:|:--:|
| $\dfrac{1}{\sqrt{x^2+a^2}}$ | $x\in\mathbb R$ | $\sinh^{-1}(x/a)+C$ |
| $\dfrac{1}{\sqrt{x^2-a^2}}$ | $x>a$ | $\cosh^{-1}(x/a)+C$ |
| $\dfrac{1}{\sqrt{x^2-a^2}}$ | $x<-a$ | $-\cosh^{-1}(-x/a)+C$ |
| $\dfrac{1}{a^2-x^2}$ | $\abs{x}<a$ | $\dfrac1a\tanh^{-1}(x/a)+C$ |
| $\dfrac{1}{a^2-x^2}$ | $\abs{x}>a$ | $\dfrac1a\coth^{-1}(x/a)+C$ |
| $\dfrac{1}{x\sqrt{a^2-x^2}}$ | $0<x<a$ | $-\dfrac1a\sech^{-1}(x/a)+C$ |
| $\dfrac{1}{\abs{x}\sqrt{x^2+a^2}}$ | $x\ne0$ | $-\dfrac1a\csch^{-1}(x/a)+C$ |
{:.centered .scroll-table style="width: fit-content; max-width: 100%; margin-inline: auto"}

On both intervals $\abs{x}>a$, the antiderivative of $1/\sqrt{x^2-a^2}$ can also be written as $\ln\abs{x+\sqrt{x^2-a^2}}+C$.
For $x\ne\pm a$, the two formulas for $1/(a^2-x^2)$ reduce to $\dfrac{1}{2a}\ln\abs{\dfrac{a+x}{a-x}}+C$.
