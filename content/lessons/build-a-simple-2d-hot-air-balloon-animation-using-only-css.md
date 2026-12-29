## 2D Animations

### Introduction

In the last video, we drew and animated the clouds. Now it's time to make the Hot Air Balloon, so let's start!

### Drawing the Hot Air Balloon

First of all, and as a general rule, every time we draw something using css, we need to break down what we want to draw like a puzzle. This will help you a **lot** when making the html markup and the css styling. So, let's break down our Hot Air Balloon:

<center>
<div data-live="0"></div>
</center>


So, our Hot Air Balloon has:

 - The Globe
 - The Basket
 - The Basket Strips


 Ok, our html markup now looks like this:

 ``` html
<div class="container">
  <div class="aero-globe">
    <div class="left"></div>
    <div class="right"></div>
    <div class="detailBottom"></div>
    <div class="stripRight"></div>
    <div class="stripLeft"></div>
    <div class="basket"></div>
  </div>
  <div class="cloud-draw -big"></div>
  <div class="cloud-draw -small"></div>
  <div class="cloud-draw -mid"></div>
</div>
```

<div data-live="01"></div>


There's always different approaches to do the css drawings depending on the developers logic. So, I'll explain the logic behind this example markup.

We're going to use the `.aero-globe` class as the base, this is going to be the top of the Globe. Everything else will be positioned relatively to it; `.left` and `.right` will be the sides of the globe and `.detailBottom` will be the little circles at the bottom. We'll do the little red bar using `:before` selector. The other classes are pretty self explanatory.

### Styling the Globe

Ok, now let's start styling the globe, first we'll do the top

```css
  .aero-globe {
    background: #ffd66e;
    background-position: center center;
    border-radius: 40%;
    border-top: 0.15rem solid #b00000;
    height: 4rem;
    position: absolute;
    width: 8rem;
    z-index: 0;
  }
```

<div data-live="02"></div>


And we have a rounder bar, notice the `z-index: 0;`. It's important because we're going to use different values of this property to create a hierarchy to show the little details at the bottom of the globe we are drawing. Now, let's add the sides

```css
.aero-globe > .left,
.aero-globe > .right,
.aero-globe > .detailBottom {
  background: #ffd66e;
  position: absolute;
}
.aero-globe > .left,
.aero-globe > .right {
  border-radius: 40%;
  height: 8rem;
  top: 0;
  width: 5rem;
  z-index: 2;
}
.aero-globe > .left {
  border-left: 0.15rem solid #b00000;
  left: 5%;
  transform: rotate(-30deg);
}
.aero-globe > .right {
  border-right: 0.15rem solid #b00000;
  right: 5%;
  transform: rotate(30deg);
}
```

<div data-live="03"></div>


And this is looking more like a Globe now. The keys here are:

1.- We're using the same `border-radius` as `.aero-globe` to simulate the rounded top side of the globe.

2.- We're using `transform: rotate(30deg);` to give that globe look that is larger at the top and smaller at the bottom.

3.- We move each side 5% to its respective side, if we don't do this, the `.aero-globe` border would show up, we don't want that.

4.- We used the `:before` selector to do the little red bar at the bottom

5.- The bottom details share some property values with the sides, specifically the background and position, so we already added it

Let's finish the globe by adding the bottom details. The logic is similar to what we just did. First, we're going to set a central circle

```css
.aero-globe > .detailBottom {
  border-bottom: 0.15rem solid #b00000;
  border-radius: 50%;
  bottom: -5rem;
  height: 2rem;
  left: 3rem;
  width: 2rem;
  z-index: 1;
}
```

<div data-live="04"></div>


And now, we'll use the `:before` and `:after` selectors for the side details, the style is very similar to the one we just used in `.detailBottom`.

``` css
.aero-globe > .detailBottom:before, .aero-globe > .detailBottom:after {
  background-color: #ffd66e;
  border-bottom: 0.15rem solid #b00000;
  border-radius: 10rem;
  content: '';
  height: 2.85rem;
  position: absolute;
  top: -.75rem;
  width: 1rem;
  z-index: 1;
}
.aero-globe > .detailBottom:before {
  border-left: 0.15rem solid #b00000;
  left: -.25rem;
  transform: rotate(30deg);
}
.aero-globe > .detailBottom:after {
  border-right: 0.15rem solid #b00000;
  right: -.25rem;
  transform: rotate(-30deg);
}
```

<div data-live="05"></div>


And boom, our globe finished!

A couple of important things to notice:

 - Like we did with the globe itself, we're using `transform: rotate` and moving each selector a little to its respective side
 - The first circle (base) was a circle, but the sides are more like a rounder bar, if we would have done two circles it wouldn't look like the bottom of a globe, which was our objective.

### Drawing the Strips and the Basket

Now we're going to make the strips. Basically a line with `transform: rotate`, just like we've been doing.

```css
  .aero-globe > .stripRight,
  .aero-globe > .stripLeft,
  .aero-globe > .basket {
    position: absolute;
  }
  .aero-globe > .stripRight,
  .aero-globe > .stripLeft {
    background: black;
    height: 9rem;
    top: 6rem;
    width: .05rem;
  }
  .aero-globe > .stripRight {
    right: 35%;
    transform: rotate(-15deg);
  }
  .aero-globe > .stripLeft {
    left: 35%;
    transform: rotate(15deg);
  }
```

<div data-live="06"></div>


And this is looking more and more like a Hot Air Balloon. Now, the last thing is to make the basket, so let's do it!

```css
  .aero-globe > .basket {
    background: #e0ab2f;
    border: 0.1rem solid #3f1010;
    border-right: none;
    height: 3rem;
    left: 1.75rem;
    top: 14rem;
    transform: skewX(25deg);
    width: 3rem;
  }
```

<div data-live="07"></div>


Wait, what's that? it looks someone cut the basket in half. Don't worry, this is normal. We're using `transform: skewX(25deg);` to give that inclined appearance on one side of the basket. Now what we're going to do is use `:before` to make the other side.

```css
  .aero-globe > .basket:before {
    background: #e0ab2f;
    border: 0.1rem solid #3f1010;
    border-left: none;
    content: '';
    height: 100%;
    right: -50%;
    position: absolute;
    top: -.1rem;
    transform: skewX(-45deg);
    width: 100%;
  }
```

<div data-live="08"></div>


And **boom**, Now we have our Hot Air Balloon completed!

We used `transform: skewX(-45deg);` for the other side of the basket and `right: -50%;` align everything and make it look as it should.

Nice, now we can make the animation.

```css
@keyframes globo_move {
  0% {
    left: 35%;
    top: 5%;
  }
  100% {
    left: 35%;
    top: 15%;
  }
}
```

<div data-live="09"></div>


And nothing happens, this is normal, we still haven't set the animation property, so let's do it.

```css
.aero-globe {
  animation: globo_move 15s alternate infinite;
  ...
}
```

This looks nice, remember the `@keyframe` at rule does transitions between the styles we define in each point (percent). Notice we used `alternate` this time instead of `linear`.

<div data-live="10"></div>


When the animation needs to be constant in two directions, we shouldn't use `animation-direction: linear` because it will look bad, let's change it and see what happens

```css
.aero-globe {
  animation: globo_move 15s linear infinite;
  ...
}
```

<div data-live="11"></div>


See what's happening? When the animation ended, it reset instantly, but without any transitions. Which is not good.

```css
.aero-globe {
  animation: globo_move 15s alternate infinite;
  ...
}
```

Ok, so we set the direction back to alternate, it doesn't seem completely natural. In real life the wind changes and the Hot Air Balloons adapts to it, changing their speed accordingly. So, let's complicate our animation a bit.

<div data-live="12"></div>



```css
@keyframes globo_move {
  0% {
    left: 15%;
    top: 5%;
  }
  25% {
    left: 15%;
    top: 15%;
  }
  40% {
    top: 10%;
  }
  50% {
    top: 5%;
  }
  60% {
    top: 15%;
  }
  75% {
    top: 15%;
  }
  100% {
    left: 45%;
    top: 5%;
  }
}
```

This looks a lot better. Notice that the start and the end of the animation are the same, but in a different position.

<div data-live="13"></div>


From 0% to 25% we have `top: 5%;` and `top: 15%;` respectively, which is the same we have from 75% to 100%.

This is because in our shorthand animation property, we are setting the `animation-direction` as alternate, which makes the animation go back and forward, which means the animation is inverted constantly.

The first time it`s from 0% to 25% and the second time is from 100% to 75%, which can also be interpreted as from 0% to 25% because it is inverted. It's a good practice to set the same start and ending when using alternate to make the animation more natural.

Another important part is our middle section. We are controlling the way the transition is going to work. If we don't do this it will look bad. Let's see what happens if we remove the middle points.



```css
@keyframes globo_move {
  0% {
    left: 15%;
    top: 5%;
  }
  100% {
    left: 45%;
    top: 5%;
  }
}
```

See how it is working now? the transition is completely linear which doesn't look natural at all. That's why we set the middle points.

<div data-live="14"></div>


### Summary

So, this has been a really fun video. Let's see what we learned today:

- We learned how to separate an image into parts for markup,
- We learned how to draw a Hot Air Balloon and
- We build our second animation

See you next time!
