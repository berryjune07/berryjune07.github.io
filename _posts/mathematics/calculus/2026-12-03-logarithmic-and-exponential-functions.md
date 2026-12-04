---
layout: post
title: "Logarithmic and Exponential Functions"
subtitle: "cal5.1"
classification: "Calculus 5.1"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Natural Logarithms

### Integral Definition

For $x>0$, define the **natural logarithm** by

\\[
\ln x=\int\_1^x \frac{\dd{t}}{t}.
\\]

By [Part 1 of the Fundamental Theorem of Calculus](/mathematics/the-fundamental-theorem-of-calculus.html#part-1), $(\ln x)^\prime=1/x$. Thus $\ln$ is strictly increasing on $(0,\infty)$, and $\ln 1=0$.

<!--more-->

### Algebraic Properties and Range

Let $a,b>0$. Substituting $t=au$ gives

\\[
\ln(ab)-\ln a
=\int\_a^{ab}\frac{\dd{t}}{t}
=\int\_1^b\frac{\dd{u}}{u}
=\ln b.
\\]

The reciprocal and quotient laws follow from the product law.

\\[
\ln(1/a)=-\ln a,\qquad
\ln(a/b)=\ln a-\ln b.
\\]

Repeated multiplication gives $\ln(a^n)=n\ln a$ for integers $n$. For rational $r=p/q$, with $q>0$, applying this identity to $(a^r)^q=a^p$ gives $\ln(a^r)=r\ln a$.

Since $\ln(2^n)=n\ln 2$ and $\ln(2^{-n})=-n\ln 2$, monotonicity gives

\\[
\lim\_{x\to\infty}\ln x=+\infty,\qquad
\lim\_{x\to0^+}\ln x=-\infty.
\\]

Thus $\ln:(0,\infty)\to\mathbb{R}$ is a bijection by continuity.

### Differentiation and Integration

If $u=u(x)$ is differentiable and nonzero on an interval, the chain rule applied to $\ln u$ or $\ln(-u)$ gives

\\[
\odv{}{x}\ln\abs{u}=\frac{u^\prime}{u},
\qquad
\int\frac{u^\prime(x)}{u(x)}\dd{x}=\ln\abs{u(x)}+C.
\\]

In particular, $\int \dd{x}/x=\ln\abs{x}+C$ on any interval that excludes $0$.

### Logarithmic Differentiation

For a differentiable function $y=y(x)$ with $y\ne0$, we have

\\[
\odv{y}{x}=y\odv{}{x}\ln\abs{y}.
\\]

In **logarithmic differentiation**, we simplify $\ln\abs{y}$ using the logarithm laws before taking its derivative.

## The Natural Exponential Function

### The Constant $e$

The **natural base** $e$ is the positive real number satisfying

\\[
\ln e=\int\_1^e\frac{\dd{t}}{t}=1.
\\]

Such a number exists because $\ln$ has range $\mathbb{R}$, and it is unique because $\ln$ is strictly increasing. Since $\ln 1=0$, we also have $e>1$.

### Definition and Laws

Define the **natural exponential function** $\exp:\mathbb{R}\to(0,\infty)$ as the inverse of $\ln$. Its inverse identities are

\\[
\ln(\exp x)=x\quad(x\in\mathbb{R}),\qquad
\exp(\ln x)=x\quad(x>0).
\\]

The product law gives $\ln(\exp x\cdot\exp y)=x+y$. Applying $\exp$ and using $\ln 1=0$ yields

\\[
\exp(x+y)=\exp x\cdot\exp y,
\qquad
\exp 0=1,
\qquad
\exp(-x)=\frac{1}{\exp x}.
\\]

### Agreement with Real Powers

For rational $r=m/n$, where $m,n\in\mathbb{Z}$ and $n>0$, the power $e^r$ is the positive $n$th root of $e^m$. Since $(e^r)^n=e^m$,

\\[
n\ln(e^r)=m\ln e=m.
\\]

Thus $\ln(e^r)=r$ and $e^r=\exp(r)$ for every rational $r$.

To extend the rational powers to a real exponent $x$, let $(r\_n)$ be any sequence of rationals tending to $x$. By [continuity of the inverse](/mathematics/inverse-functions-and-their-derivatives.html#monotonicity-and-continuity),

\\[
\lim\_{n\to\infty}e^{r\_n}
=\lim\_{n\to\infty}\exp(r\_n)=\exp(x).
\\]

The limit is independent of the rational sequence, so it defines the real power $e^x$. Every continuous extension of the rational powers must take this value at $x$, by density of $\mathbb{Q}$. Therefore

\\[
\exp(x)=e^x\qquad(x\in\mathbb{R}).
\\]

### Differentiation and Integration

By the [derivative formula for inverse functions](/mathematics/inverse-functions-and-their-derivatives.html#derivatives-of-inverse-functions), the derivative of $\exp$ at $x$ is the reciprocal of the derivative of $\ln$ at $e^x$. Thus

\\[
\odv{}{x}e^x=\frac{1}{1/e^x}=e^x.
\\]

For a differentiable function $u=u(x)$, the chain rule now gives

\\[
\odv{}{x}e^u=e^u u^\prime,\qquad
\int e^{u(x)}u^\prime(x)\dd{x}=e^{u(x)}+C.
\\]

## General Bases and Real Powers

### Exponentials and Logarithms to Base $a$

For any $a>0$, the rational power law gives $a^r=e^{r\ln a}$ for rational $r$. Since the right-hand side is continuous in the exponent, the same rational limit construction gives

\\[
a^x=e^{x\ln a}\qquad(x\in\mathbb{R}).
\\]

The exponential law and this definition give $a^{x+y}=a^xa^y$ and $(a^x)^y=a^{xy}$ for real $x,y$.

For $a\ne1$, the function $x\mapsto a^x$ is a bijection from $\mathbb{R}$ to $(0,\infty)$. It is increasing for $a>1$ and decreasing for $0<a<1$. Its inverse is the **logarithm to base $a$**, given by

\\[
\log\_a x=\frac{\ln x}{\ln a}
\qquad(x>0).
\\]

Differentiating gives

\\[
\odv{}{x}a^x=a^x\ln a,\qquad
\odv{}{x}\log\_a x=\frac{1}{x\ln a}.
\\]

For $a\ne1$, $\int a^x\dd{x}=a^x/\ln a+C$. For another base $b>0$ with $b\ne1$, dividing $\ln x$ and $\ln a$ by $\ln b$ gives the change of base formula $\log\_a x=\log\_b x/\log\_b a$.

### The General Power Rule

Since $x^r=e^{r\ln x}$ for $x>0$ and $r\in\mathbb{R}$,

\\[
\odv{}{x}x^r=e^{r\ln x}\frac{r}{x}=rx^{r-1}.
\\]

Consequently, $\int x^r\dd{x}=x^{r+1}/(r+1)+C$ for $x>0$ and $r\ne-1$.
If the exponent also varies, then for differentiable $u=u(x)>0$ and $v=v(x)$,

\\[
\odv{}{x}\bigl(u^v\bigr)
=u^v\left(v^\prime\ln u+v\,\frac{u^\prime}{u}\right).
\\]

This follows by differentiating $e^{v\ln u}$.

### Limit Formulas

Since the derivative of $\ln$ at $1$ is $1$,

\\[
\lim\_{h\to0}\frac{\ln(1+h)}{h}=1.
\\]

For fixed $x\in\mathbb{R}$ and sufficiently small nonzero $h$, write $(1+xh)^{1/h}=\exp\bigl(\ln(1+xh)/h\bigr)$. The exponent tends to $x$ by the preceding limit when $x\ne0$, and equals $0$ when $x=0$. By continuity of $\exp$,

\\[
\lim\_{h\to0}(1+xh)^{1/h}=e^x.
\\]

Taking $h=1/n$ gives $\lim\_{n\to\infty}(1+x/n)^n=e^x$. In particular, setting $x=1$ gives the two limit forms of $e$.

\\[
e=\lim\_{h\to0}(1+h)^{1/h}
=\lim\_{n\to\infty}\left(1+\frac1n\right)^n.
\\]
