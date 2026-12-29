### Introduction
Yesterday we finished our hot air balloon 2D animation. Now it's time to step up and see how we can make a 3D animation. For this example, we're going to draw and animate coins falling on the floor. Let's get started!

### Getting Start
Just like we did in the first video, we're going to set up our project directory. Here I have a simple project structure with an `index.html` file and a `styles` folder, where we're going to save all of our CSS files in here. Let's open the `index.html` file and apply a simple boilerplate template and add the `css` file for the `container` and [normalize](https://necolas.github.io/normalize.css/).

``` html
  <head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" type="text/css" href="styles/normalize.css">
    <link rel="stylesheet" type="text/css" href="styles/container.css">
    <title>Css Animation</title>
  </head>
  <body>
    <div class="container">
    </div>
  </body>
  </html>
```

Now let's start styling.

First, we give some base style for the container

``` css
.container {
  background: #F5F5F5;
  height: 60vh;
  overflow: hidden;
  position: relative;
  width: 50%;
}
```

<div data-live="02"></div>


### Drawing the Coins
First, let's add the css file. I called it `coin-animated` which is the coin container class name, you can change it to your liking.

``` html
  ...
  <link rel="stylesheet" type="text/css" href="styles/coin-animated.css">
  ...
```

Now, just like we did with the hot air balloon, we're going to analyze and break down what we want to draw:


<div data-live="0"></div>


This is the coin we will draw, but first, let me explain a bit about something important. When we work with three dimensions in `CSS`, we need to think that every element will have a **front**, **back** and, of course **sides**. That's because now we have **DEPTH**, which affects both height and width. However, `CSS` doesn't create elements with depth automatically, so we have to simulate that.

But, how do we use three dimensions? Well, there're a couple of ways depending on your requirements:

  - If the element you want to show is statical, like for example a 3D mobile; the best way is to use `perspective` property in a parent container, and do the 3D styles inside of it.
  - If the element you want to show is animated, the best way is to use `transform-style: preserve-3d;`.

With that Explained, now it's time to analyze our coin.

  - The first thing we notice is that it has two opposite sides, so that  they are going to be our `front` and `back`, good.
  - Both, `front` and `back` are dual color, and have circles of different sizes inside of it. We'll use `:before` and `:after` selectors to match that.
  - But, and this is very important, remember that now we have depth. So, the width is also three dimensional. If we rotate the coin, we notice it has width, to emulate that we are going to duplicate our `front` and our `back`, let's call them `front_b` and `back_b`; don't worry, I know this a bit confusing, but bear with me. You will understand it better when we start drawing.

So, we already analyzed the image, and we got `back`, `front`, `back_b`, `front_b`, and remember that our container class is `coin-animated`. So, our html markup will be like this.

  ``` html
<div class="coin-animated">
    <span class="back"></span>
    <span class="back_b"></span>
    <span class="front"></span>
    <span class="front_b"></span>
  </div>
  ```

Nice, now it's time to start drawing. First the container:

``` css
  .coin-animated {
    bottom: 0;
    height: 5rem;
    left: 0;
    margin: auto;
    position: absolute;
    right: 0;
    top: 0;
    transform-style: preserve-3d;
    width: 5rem;
  }

```

The key here is `transform-style: preserve-3d;`, this is what "activates" the depth in the transitions that use transform. We limitate the size to `5rem`, and center the coin. Now let's do the back.

``` css
  .coin-animated > .back,
  .coin-animated > .back_b {
    background: #e79119;
    border-radius: 50%;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
  }
  .coin-animated > .back {
    z-index: 1;
  }
```

<div data-live="05"></div>


Nothing crazy here, just an orange circle. We set `z-index: 1;` just in `.back` because we want `.back_b` to be behind it, and just be visible when the coin is rotating. Now, let's add the back details

``` css

  .coin-animated > .back:before,
  .coin-animated > .back:after {
    box-sizing: border-box;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
  }
  .coin-animated > .back:before {
    border: 0.6rem solid #FBB041;
    border-radius: 50%;
    content: '';
  }
  .coin-animated > .back:after {
    align-content: center;
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    color: white;
    content: "100";
    font-family: Helvetica;
    font-size: 1.5em;
    font-weight: bold;
    text-align: center;
  }

```

And now this looks more like a coin. we use `box-sizing: border-box;` to avoid being affected by `border-width` and we center the number with flexbox. Now we're going to do the front, which is basically the same style as back.

<div data-live="06"></div>


``` css
  .coin-animated > .back,
  .coin-animated > .back_b,
  .coin-animated > .front,
  .coin-animated > .front_b {
    background: #e79119;
    border-radius: 50%;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
  }
  .coin-animated > .back {
    z-index: 1;
  }
  .coin-animated > .front {
    z-index: 2;
  }
  .coin-animated > .back:before,
  .coin-animated > .back:after,
  .coin-animated > .front:before,
  .coin-animated > .front:after {
    box-sizing: border-box;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
  }
  .coin-animated > .back:before,
  .coin-animated > .front:before {
    border: 0.6rem solid #FBB041;
    border-radius: 50%;
    content: '';
  }
  .coin-animated > .back:after,
  .coin-animated > .front:after {
    align-content: center;
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    color: white;
    font-family: Helvetica;
    font-size: 1.5em;
    font-weight: bold;
    text-align: center;
  }
  .coin-animated > .back:after {
    content: "100";
  }
  .coin-animated > .front:after {
    content: "DD";
  }
```

<div data-live="07"></div>


Now, we need to give some depth to the coin, let's use `transform: rotateY` in `.coin-animated` and see what it looks like.

``` css
  .coin-animated {
    ...
    transform: rotateY(-110deg);
    ...
  }
```

<div data-live="08"></div>


See? this is what I was explaining before, `CSS` doesn't create depth, we have to simulate it by ourselves. To do that we can use `transform: rotateZ`. Let's set a small rotation, something like `.6rem` in our `.back`

``` css

  .coin-animated > .back {
    transform: translateZ(0.6rem);
    z-index: 1;
  }

```

<div data-live="09"></div>


Nice, now we have some depth, but it doesn't look like our back at all, what's happening? Don't worry, this is normal, because both `.front` and `.back` are pointing to the same direction, which is the normal behavior of `CSS`. We can modify that using `transform: rotateY`, so let's invert the rotation in our back as well

``` css

  .coin-animated > .back {
    transform: rotateY(180deg) translateZ(0.6rem);
    z-index: 1;
  }

```

<div data-live="10"></div>


And boom, we have our `.front` and `.back` correctly positioned, but we have a problem, see the space in between? If we apply a `transform: rotateY(90deg)` we don't see anything. So we need to fix that. Let's apply transform to our `.back_b` and `.front_b`.

``` css

  .coin-animated > .back_b {
    transform: translateZ(-0.55rem);
  }
  .coin-animated > .front_b {
    transform: translateZ(-0.05rem);
  }

```

<div data-live="11"></div>


Well, it looks like nothing changed. This is normal. Both `back_b` and `front_b` need something to link them to give the effect of depth. We're going to use `:before` and `:after` selectors in `.coin-animated`

```css

  .coin-animated:before {
    background: #e79119;
    content: '';
    height: 100%;
    left: 50%;
    margin-left: -.25rem;
    position: absolute;
    top: 0;
    transform: rotateY(-90deg);
    transform-origin: 100% 50%;
    width: .6rem;
  }

  .coin-animated:after {
    background: #E79119;
    content: '';
    height: .55rem;
    left: 2.5%;
    position: absolute;
    top: 50%;
    transform: rotateX(90deg) translateY(-.35rem);
    transform-origin: 50% 50%;
    width: 95%;
  }

```

<div data-live="12"></div>


And boom, we have now completed our coin. If we now make a rotation in `Y` and `X` between `120deg` and `80deg`, we notice that we can now see the side width of the coin. Now it's time to animate!

First, I recommend to analyze and break the transition just like we do when drawing, this a fairly complicated animation, so we need to think of each state and it's duration. For this example, the states will be something like this:

  - Coins fall while rotating
  - Coins rebound on the floor, each time the rebound is smaller, and normally there are 3-4 rebounds
  - Coins try to rotate but do not have enough strength, which results in incomplete rotations until they stop

Knowing this, let's animate!

``` css

@keyframes coin {
  0% {
    top: -10%;
    transform: rotateY(0);
  }
  30% {
    top: 90%;
    transform: rotateY(360deg);
  }
  37.5% {
    top: 65%;
    transform: rotateX(65deg) rotateY(30deg);
  }
  45% {
    top: 90%;
    transform: rotateX(120deg) rotateY(30deg);
  }
  52.5% {
    top: 80%;
    transform: rotateX(180deg) rotateY(30deg);
  }
  60% {
    top: 90%;
    transform: rotateX(65deg) rotateY(-40deg);
  }
  62.5% {
    transform: rotateX(65deg) rotateY(40deg);
  }
  65% {
    transform: rotateX(65deg) rotateY(-20deg);
  }
  66.25% {
    transform: rotateX(65deg) rotateY(20deg);
  }
  67.5%, 100% {
    top: 90%;
    transform: rotateX(65deg);
  }
}

```

<div data-live="13"></div>


And **boom** we have our coin animated!
Let's break down what we just did. First, we define a fall from `top: -10%;` to `top: 90%;`; to make it rotate, we set `rotateY(0);` in the initial state and `rotateY(360deg);` in our first point.

To make the effect of rebound we play with various `tops` until we reach our impact point which is `top: 90%;`, after the first rebound we start using `rotateX()` to simulate the natural behavior of a coin that just rebounds.

To maintain the final state of the coin for a while, before it repeats, we make the animation finish before `100%`, in this case at `67.5%`. However, the properties needs to be set in both points, the final state of our animation (`67.5%`) and the actual final state (100%); If we don't do this, it will transition back to the initial state`.

Finally, each point is a result from my calculations for the total duration based on how a coin falls in real life. The fall and first rebound take double the time of the second, and this behavior repeats until the coin is completely stopped. So, if the first rebound takes, let's say `1.5s`, the second will be `.75s` and the third one `.375s`. Then, it doesn't rebound anymore, and it will just keep moving until it's completely stopped.

Ok, we already have our coin with its animation, but in the example we showed various coins, not just one, so let's add those.

``` css
  .coin-animated {
    height: 5rem;
    margin: -3rem auto;
    position: absolute;
    transform-style: preserve-3d;
    width: 5rem;
  }
  .coin-animated:nth-child(1) {
    animation: coin 5s linear infinite;
    left: 75%;
  }
  .coin-animated:nth-child(2) {
    animation: coin 10s linear infinite;
    left: 50%;
  }
  .coin-animated:nth-child(3) {
    animation: coin 7.5s linear infinite;
    left: 32.5%;
  }
  .coin-animated:nth-child(4) {
    animation: coin 8s linear infinite;
    left: 17.5%;
  }
  .coin-animated:nth-child(5) {
    animation: coin 4s linear infinite;
    left: 62.5%;
  }

```

<div data-live="14"></div>


First we delete the animation from our main class, along with its `top`, `bottom`, `left` and `right`. Then, we set new animations and positions using `:nth-child`. Now we add the coins to our `index.html` file.

``` html

    <div class="coin-animated">
      <span class="back"></span>
      <span class="back_b"></span>
      <span class="front"></span>
      <span class="front_b"></span>
    </div>

```

<div data-live="15"></div>


And that's it, we have our falling coins!


### Summary

So today we did **a lot**

 - We learned the concepts behind 3D drawing using CSS,
 - We learned how to draw coins,
 - We learned how to simulate depth,
 - We built and applied a rotational 3D animation

See you in the next video!
