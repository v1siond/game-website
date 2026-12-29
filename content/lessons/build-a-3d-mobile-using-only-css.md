### Introduction
Yesterday we learned how `CSS` 3D animation works. Now, it's time to see how we can make statical 3D elements. For this example, we're going to make a 3D Smartphone.

### Getting Started
Here I have a simple project structure with an `index.html` file and a `styles` folder, and we already have applied a simple boilerplate template and added the `css` file for the `container`. We also added [normalize](https://necolas.github.io/normalize.css/) and the mobile.

``` html
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" type="text/css" href="styles/normalize.css">
  <link rel="stylesheet" type="text/css" href="styles/container.css">
  <link rel="stylesheet" type="text/css" href="styles/mobile.css">
  <title>Css Animation</title>
</head>
<body>
  <div class="container">
  </div>
</body>
</html>
```

First, let's style the container.

``` css

  .container {
    background: #F5F5F5;
    height: 100vh;
    overflow: hidden;
    perspective: 80em;
    position: relative;
    width: 50%;
  }

```

<div data-live="02"></div>

The key here, is `perspective`, which gives us the possibility to see elements in a three dimensional way. It's important to keep in mind that this property affects the child elements and not the element itself.

Now, let's analyze our image to do the markup

A smartphone has a
 - Screen, which also, is going to simulate the border.
 - Speaker and
 - Button
 - And remember, we're working with three dimensions, so we have to add the mobile back.

So, we have `.screen`, `.speaker`, `.button`, `.mobile-back` and our main `class` is `mobile`, now, our html markup looks like this

``` html
    <div class="mobile">
      <div class="screen"></div>
      <div class="speaker"></div>
      <div class="button">
        <div class="tool-tip">Click me!</div>
      </div>
    </div>
    <div class="mobile-back"></div>
```

<div data-live="03"></div>


Ok, the first thing we're going to do is to style the front and back.

``` css
  .mobile,
  .mobile-back {
    background-color: #F5F5F5;
    border: 0.05rem solid #333333;
    border-radius: 1.85rem;
    box-shadow: inset 0 0.2rem 1.5rem -0.5rem rgba(0, 0, 0, 0.35), inset 0 -0.2rem 1.5rem -0.5rem rgba(0, 0, 0, 0.35), inset 0.3rem 0 1.5rem -0.5rem rgba(0, 0, 0, 0.35), inset -0.3rem 0 1.5rem -0.5rem rgba(0, 0, 0, 0.35), 0 .75rem 1rem -.5rem rgba(0, 0, 0, 0.5);
    height: 25rem;
    left: 10%;
    outline: 1px solid transparent;
    padding: 3rem 1.5rem;
    position: relative;
    top: rem;
    transform: rotateY(-20deg);
    width: 15rem;
    z-index: 5;
  }
```

<div data-live="04"></div>


What's happening here? Don't worry, I know it's a lot of code. I'll explain everything.

We are setting various shadows in our front to give the effect of brightness. We are using `position: relative;` because the **screen**, the **speaker** and the **button** will be positioned absolutely. We set `padding: 3rem 1.5rem;`, to make the sides of the screen, look how the size changes as we remove it. Lastly, we use `transform: rotateY(-20deg);` to give the mobile, the desired position.

But we have a couple of problems. First our `mobile back` is below our front instead of behind, and we also lack depth. So, let's fix that.

``` css

  .mobile-back {
    position: absolute;
    transform: rotateY(-20deg) translateZ(-1.5rem);
    z-index: 1;
  }

```

<div data-live="05"></div>


This is **a lot** better, we set `position: absolute` and give a `translateZ(-1.5rem)` to put the mobile-back behind and, because the element is statical, it's not necessary to use `:before` and `:after` selectors to fill empty spaces. As you can see, the positioning of the element already performs the effect.

 But, it's important to keep in mind we used `border: 0.05rem solid #333333;` before, this is an important part of the three-dimensional appearance. See what it looks like if  we remove it. As you can see, the borders lost definition, and it doesn't look good at all. Let's reset our border, and now it's time to make the screen. Basically a black rectangle.

``` css
  .mobile > .screen {
    background: black;
    border: .2rem solid grey;
    box-sizing: border-box;
    height: 100%;
    position: relative;
    width: 100%;
  }
```

<div data-live="06"></div>


We use `border` to give a little depth to the screen and `box-sizing: border-box;`
to prevent the effects of `border-width` in the element size.

Now let's make the **speaker**

```
  .mobile > .speaker,
  .mobile > .button {
    background-color: silver;
    box-shadow: 0 0 0rem .05rem black;
    content: '';
    position: absolute;
  }
  .mobile > .speaker {
    border-radius: 2rem;
    top: 1.5rem;
    height: .3rem;
    left: calc(50% - 2.5rem);
    width: 5rem;
  }

```

<div data-live="07"></div>


The **speaker** and the **button** share some properties. So, we already added it. We use `left: calc(50% - `element half width`); to center the elements and also, we set `box-shadow: 0 0 0rem .05rem black;` to make them look more realistic.

Now, let's make the button.

``` css
  .mobile > .button {
    border-radius: 50%;
    cursor: pointer;
    height: 2rem;
    bottom: .5rem;
    left: calc(50% - 1rem);
    transition: all .5s;
    width: 2rem;
  }
  .mobile > .button:hover {
    background-color: #adadad;
    transform: scale(1.05);
  }

```

<div data-live="08"></div>


And this is almost complete. The last thing we're going to do is the **tool-tip**, which is going to be a rounded black bar containing the message *click me*.

``` css
  .mobile > .button:hover > .tool-tip {
    opacity: 1;
    transform: scale(1);
  }
  .mobile > .button > .tool-tip {
    background: black;
    border-radius: 5rem;
    color: white;
    display: block;
    opacity: 0;
    padding: .35rem;
    position: absolute;
    right: -6rem;
    text-align: center;
    transition: opacity 1s;
    width: 5rem;
  }

```

<div data-live="09"></div>


And **boom** our awesome smartphone is finished. There are cases where we probably wanna show something inside of the mobile, like for example what your app looks like in small devices. So, let's make an animation for that!

First, let's create an images folder and add some images to it. Then we create a `.slider` container inside `.screen`

``` html

  <div class="screen">
    <div class="slider">
      <img class='image' src="images/example.jpg">
      <img class='image' src="images/example1.jpg">
      <img class='image' src="images/example2.gif">
      <img class='image' src="images/example3.jpg">
    </div>
  </div>

```

<div data-live="10"></div>


And now, we style the `.slider` and modify our `.screen` code a bit 

``` css

  .mobile > .screen,
  .mobile > .screen > .slider {
    background: black;
    box-sizing: border-box;
    display: flex;
    height: 100%;
    position: relative;
     }
  .mobile > .screen {
    border: .2rem solid grey;
    overflow: hidden;
  }
  .mobile > .screen > .slider {
    width: 400%;
  }
  .mobile > .screen > .slider > .image {
    max-width: 100%;
  }

```

<div data-live="11"></div>


It's time to make and apply the animation.

``` css

  @keyframes slider {
    0%, 20% {
      left: 0;
    }
    25%, 45% {
      left: -100%;
    }
    50%, 70% {
      left: -200%;
    }
    75%, 100% {
      left: -300%;
    }
  }

  .mobile > .screen > .slider {
    animation: slider 15s alternate infinite;
    ...
  }

```

<div data-live="12"></div>


And **boom** we have our mobile showing responsive design. Let's break the logic down behind what we just did.

 - First we set `overflow: hidden;` in `.screen` to hide every image outside of it. The screen has a width of `100%`. We're using that to our advantage, basically every image will have a max width of `100%`, so we can multiply `100%` with the quantity of images, four in this case, and that will give us the slider width. So, `4 * 100% = 400%`

 - Lastly, what we do is move the `.slider` to the left by `-100%` every X seconds, why `100%`? because that's the image size. Also, we use `animation-direction: alternate;` to make it constant.

 ### Summary

 Today was fun and we did quite a bit.

  - We learned how to use perspective
  - We learned how to draw a bidimensional and three-dimensional Smartphone
  - And we did a simple slider

See you in the next video!
