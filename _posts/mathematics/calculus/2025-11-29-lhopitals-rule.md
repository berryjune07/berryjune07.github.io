---
layout: post
title: "L'Hôpital's rule"
subtitle: "cal3.9"
classification: "Calculus 3.9"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Cauchy's Mean Value Theorem

Let $u<v$ and suppose that $f$ and $g$ are continuous on $[u,v]$ and differentiable on $(u,v)$. Then some $\xi\in(u,v)$ satisfies

\\[
\bigl(f(v)-f(u)\bigr)g^\prime(\xi)
=\bigl(g(v)-g(u)\bigr)f^\prime(\xi).
\\]

<!--more-->

_Proof._
The function

\\[
H(t)=\bigl(g(v)-g(u)\bigr)\bigl(f(t)-f(u)\bigr)
-\bigl(f(v)-f(u)\bigr)\bigl(g(t)-g(u)\bigr)
\\]

vanishes at both endpoints. By [Rolle's Theorem](/mathematics/the-mean-value-theorem.html#rolles-theorem), $H^\prime(\xi)=0$ for some $\xi\in(u,v)$, which gives the identity.

If $g^\prime$ is nowhere zero on $(u,v)$, the ordinary Mean Value Theorem gives $g(v)\ne g(u)$. Hence

\\[
\frac{f(v)-f(u)}{g(v)-g(u)}=\frac{f^\prime(\xi)}{g^\prime(\xi)}.
\\]

## L'Hôpital's Rule

Let $a\in\mathbb{R}\cup\\{-\infty,+\infty\\}$ be an endpoint of an open interval $I$. All limits below are taken from within $I$. Suppose that $f$ and $g$ are differentiable on $I$, with $g^\prime\ne0$, and that

\\[
\lim\_{x\to a}\frac{f^\prime(x)}{g^\prime(x)}=L
\qquad\bigl(L\in\mathbb{R}\cup\\{-\infty,+\infty\\}\bigr).
\\]

If either $f(x)\to0$ and $g(x)\to0$, or $\abs{g(x)}\to\infty$, then

\\[
\lim\_{x\to a}\frac{f(x)}{g(x)}=L.
\\]

The second case includes the form $\infty/\infty$. At a finite point, the two-sided version follows by applying the rule on both sides and obtaining the same limit.

For both proofs, the ordinary Mean Value Theorem shows that $g$ is one-to-one on $I$. For distinct $x,t\in I$, Cauchy's Mean Value Theorem gives

\\[
Q(x,t):=\frac{f(x)-f(t)}{g(x)-g(t)}=\frac{f^\prime(\xi)}{g^\prime(\xi)}
\\]

for some $\xi$ strictly between $x$ and $t$.

### The $0/0$ Form

_Proof._
Since $g$ is one-to-one, it has at most one zero. We may therefore restrict to an interval near $a$ on which $g(x)\ne0$.

Suppose first that $L$ is finite. Given $\varepsilon>0$, choose a neighborhood of $a$ in which $\abs{f^\prime/g^\prime-L}<\varepsilon$. For distinct $x,t$ in this neighborhood within $I$, we have $\abs{Q(x,t)-L}<\varepsilon$. Holding $x$ fixed and sending $t\to a$ gives

\\[
\abs{\frac{f(x)}{g(x)}-L}\le\varepsilon,
\\]

since $f(t)\to0$ and $g(t)\to0$. Thus $f(x)/g(x)\to L$.

If $L=+\infty$, then for every $B>0$, the same argument starts with $Q(x,t)>B$ and gives $f(x)/g(x)\ge B$ near $a$. The case $L=-\infty$ follows by replacing $f$ by $-f$.

### An Unbounded Denominator

_Proof._
Choose $t$ sufficiently close to $a$ and let $x$ lie between $t$ and $a$ in $I$. For $x$ sufficiently close to $a$, $g(x)\ne0$, and

\\[
\frac{f(x)}{g(x)}
=Q(x,t)\left(1-\frac{g(t)}{g(x)}\right)+\frac{f(t)}{g(x)}.
\\]

Suppose first that $L$ is finite. Given $\varepsilon>0$, choose $t$ so that $\abs{Q(x,t)-L}<\varepsilon$ for every $x$ between $t$ and $a$. Then

\\[
\abs{\frac{f(x)}{g(x)}-L}
\le \varepsilon\abs{1-\frac{g(t)}{g(x)}}
+\frac{\abs{f(t)-Lg(t)}}{\abs{g(x)}}.
\\]

With $t$ fixed, the factor on the right tends to $1$ and the last term tends to $0$. Since $\varepsilon$ is arbitrary, the quotient tends to $L$.

If $L=+\infty$, take any $B>0$ and choose $t$ so that $Q(x,t)>2(B+1)$ for $x$ between $t$ and $a$. For $x$ sufficiently close to $a$, we have $1-g(t)/g(x)>1/2$ and $\abs{f(t)/g(x)}<1$. Thus $f(x)/g(x)>B$. Replacing $f$ by $-f$ again gives the case $L=-\infty$.

### Repeated Application

The rule can be applied again to the derivative quotient $f^\prime/g^\prime$ if that quotient also satisfies the hypotheses. Each application compares the existing quotient with the quotient of the derivatives of its numerator and denominator.

## Other Indeterminate Forms

For the form $0\cdot\infty$, write $uv=u/(1/v)$ when $u\to0$ and $\abs{v}\to\infty$. For the form $\infty-\infty$, combine the terms over a common denominator.

\\[
u-v=\frac{1/v-1/u}{1/(uv)}.
\\]

In each case the resulting quotient has the form $0/0$.

For the forms $0^0$, $1^\infty$, and $\infty^0$, taking the logarithm reduces the problem to a product when $u>0$ near the point of approach.

\\[
u^v=\exp(v\ln u).
\\]

If $v\ln u\to M$, then $u^v\to e^M$ for finite $M$, to $0$ for $M=-\infty$, and to $+\infty$ for $M=+\infty$.
