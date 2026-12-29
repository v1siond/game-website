## 2D Animations

### Introduction
Today, we are going to learn about CSS Drawing and Animations.  The at-rule `@keyframe`, will give us the possibility to make animations using only CSS. To learn how to implement it, we're going to do two examples. The first example will be a 2D hot air balloon, and the second example will be 3D coins using `perspective`. Each example will be divided in two phases: the first will cover the drawing of the elements, and the second the actual animation. So, let's get started!

### Getting Started

First, we're going to set up our project directory. Here I have a simple project structure with an `index.html` file and a `styles` folder, where we're going to save all of our CSS files. Let's open the `index.html` file and apply a simple boilerplate template

```html
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Css Animation</title>
    </head>
    <body>
      <div class="container">
      </div>
    </body>
  </html>
```
Now, let's add [normalize](https://necolas.github.io/normalize.css/) and the main CSS file to our head.

```html
  <link rel="stylesheet" type="text/css" href="styles/normalize.css">
  <link rel="stylesheet" type="text/css" href="styles/container.css">
```

With this done, it's time to start styling.

## 2D Hot Air Balloon

### Styling the Container

The first thing we're going to do is give styles to the container. This will be "the sky" in our animation.

```css
container {
  background: lightblue;
  height: 60vh;
  overflow: hidden;
  position: relative;
  width: 50%;
}
```

<div data-live="02"></div>


The key properties here are `overflow: hidden` and `position: relative`.
`overflow: hidden` is important because we don't want our animation to be visible outside the container and
`position: relative` is important because all the other elements will be positioned absolutely and we want them relative to the container and not the body.

### Drawing the Clouds

First, we need to add the CSS clouds file to our `head` tag

```html
  <link rel="stylesheet" type="text/css" href="styles/normalize.css">
  <link rel="stylesheet" type="text/css" href="styles/clouds.css">
  <link rel="stylesheet" type="text/css" href="styles/container.css">
```

Ok, once that is completed we can start styling the clouds, which are the ones that will give the movement effect. first we're going to create a `div` with the class `.cloud-draw`, which is the name I choose for this example. You can modify all of the class names to your liking.

```html
<body>
    <div class="container">
      <div class="cloud-draw"></div>
    </div>
</body>
```

Let’s make the clouds using ovals of different sizes. First we want to create a white oval as the base.

```css
.cloud-draw {
  background: white;
  border-radius: 50%;
  height: 4.5rem;
  left: 25%;
  position: absolute;
  top: 20%;
  width: 11rem;
}
```

<div data-live="04"></div>

This doesn't look like a cloud at all, but don't worry. Now we're going to use `:before` and `:after` to do some magic. We'll use the same style we just applied to the `.cloud-draw` class, with some minor modifications

```css
.cloud-draw:before, .cloud-draw:after {
  background: linear-gradient(to top, #EFEBE5 5%, white 100%);
  border-radius: 50%;
  content: '';
  height: 100%;
  position: absolute;
  top: 50%;
}
```

It seems like nothing has changed, that's because we still haven't set any width. So, let's do that.

```css
.cloud-draw:before {
  width: 75%;
  left: -20%;
}
.cloud-draw:after {
  width: 100%;
  right: -20%;
}
```

<div data-live="06"></div>


And boom, we now have a cloud. Notice that the `:before` has less width. This is what actually makes it look like a cloud. Another important thing is the `background: linear-gradient(to top, #EFEBE5 5%, white 100%);`. This gives the cloud a more realistic look. But, in reality all the clouds are different, so let's modify the code a bit to have clouds of different sizes. First, we want to add a couple more clouds and the modifiers to our `index.html`/ For this tutorial we're using three sizes, small, mid and big.

```html
  <div class="container">
    <div class="cloud-draw -big"></div>
    <div class="cloud-draw -small"></div>
    <div class="cloud-draw -mid"></div>
  </div>
```

<div data-live="07"></div>


Now we take the class we already defined, and add the modifiers style.

```css
.cloud-draw.-big {
  height: 6rem;
  top: 5%;
  width: 15rem;
}
.cloud-draw.-mid {
  height: 4.5rem;
  top: 70%;
  width: 11rem;
}
.cloud-draw.-small {
  height: 3rem;
  top: 45%;
  width: 5rem;
}
```

<div data-live="08"></div>


And now we have three clouds of different sizes. Notice that we remove the `width` and `height` we had before in our main class, and set new values for each size. We already have the clouds, so now let’s animate them.

### Animating the clouds

Let's make the animation, and then I will explain each part.

```css
@keyframes wind_horizontal {
  0% {
    left: 105%;
    opacity: 1;
  }
  65% {
    opacity: 0;
  }
  100% {
    opacity: 0;
    left: -100%;
  }
}
```

The `@keyframes` is doing transitions from the styles we set in specifics points. Each point represents a percent of the total time we decide the animation will last. For example, if we apply the animation we just defined to an element like this `animation: wind_horizontal 5s`, 0% will be equal to 0s, 100% will be equal to 5s and 65% will be equal to 3.25s. So, what `@keyframes` does is set 0% as the initial state, and makes transitions from point to point (percent), until it reaches 100% which indicates the final state of the animation. 

We can define as many points as we need. The more complex the animation, the more points we need to define. Another important thing to know is that, if we don't modify any property, it will take the value of the element we are applying to the animation to by default.

Let's apply our animation

```css
.cloud-draw {
  animation: wind_horizontal 10s linear infinite;
  background: white;
  border-radius: 50%;
  position: absolute;
}
```

Let's break down what we just did. `animation` is a shorthand property for `animation-name`, `animation-duration`, `animation-timing-function`, `animation-delay`, `animation-fill-mode`, `animation-direction`, `animation-play-state` and `animation-iteration-count`.

<div data-live="10"></div>


In this example we are setting `animation-name` (wind_horizontal), `animation-duration` (10s), `animation-direction` (linear) and `animation-iteration-count` (infinite).

Let's modify the `animation-direction` and see what happens.

```css
.cloud-draw {
  animation: wind_horizontal 10s alternate infinite;
  background: white;
  border-radius: 50%;
  position: absolute;
}
```

<div data-live="11"></div>

See how it is working now? The animation goes back and forward. Now let's modify the `animation-iteration-count`

```css
.cloud-draw {
  animation: wind_horizontal 10s alternate 4;
  background: white;
  border-radius: 50%;
  position: absolute;
}
```

<div data-live="12"></div>


As you can see, now the animation runs only 4 times before getting back to its initial state, which is not the one we set in the `@keyframes`, but the element itself. There are a lot more options, but let's keep it simple for now. We're going to explore more options later on.

Let's reset the values we modified

```css
.cloud-draw {
  animation: wind_horizontal 10s linear infinite;
  background: white;
  border-radius: 50%;
  position: absolute;
}
```

We have a problem, we defined the animation in the main class, and all the clouds are running at the same speed, which doesn't look right. We want to make it seem natural. So, what we're going to do is apply the animation with a different duration for each modifier.

<div data-live="13"></div>


```css
.cloud-draw.-big {
  animation: wind_horizontal 17.5s linear infinite;
  height: 6rem;
  top: 5%;
  width: 15rem;
}
.cloud-draw.-mid {
  animation: wind_horizontal 10s linear infinite;
  height: 4.5rem;
  top: 70%;
  width: 11rem;
}
.cloud-draw.-small {
  animation: wind_horizontal 15s linear infinite;
  height: 3rem;
  top: 45%;
  width: 5rem;
}
```

<div data-live="14"></div>


And **boom**, now we have three clouds moving at different speeds, which looks a lot better.

### Summary

Today we covered **a lot**:

We learned how to draw clouds,
We learned how the at-rule @keyframes work, and
We built and applied our first animation.

If you want to dig more into animations, here's a couple of helpful links.

### Resources

- [CSS aniumations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations/Using_CSS_animations)
- [Can I use CSS Animations](https://caniuse.com/#feat=css-animation)
