# Efficient JavaScript Queues with Array Interface

JavaScript Array is a convenient data structure.
The size of the array is flexible.
So you don't need to specify the array size initially.
Moreover, we can use it as a stack, queue, and DEQue (double-ended queue).
The following diagram summarizes the related methods and properties:

![array](docs/js-array.png)

When we use a JavaScript array as a queue,
we use `push` to insert an item to the queue and
`shift` to get an item from the queue.
We can also check whether the queue is empty
by checking whether the `length` is zero.

Since ES2022, we now can use `at(-1)` to get the tail value of the queue.
Similarly, we can use `at(0)` to get the head value of the queue.

This project uses the above APIs to implement a queue.

## `queue`: Asymptotically Efficient Queue

The `shift` operation of JavaScript is slower than `pop`
because it requires rearranging the array.
In terms of time complexity,
JavaScript's `shift` operation takes _O_(_n_) time
while `push` or `pop` operations take _O_(1) time.
This makes the queue implementation using JavaScript array impractical,
while the stack implementation is efficient and practical.

The `shift` operation of `queue.js` has an asymptotic time complexity of _O_(1).

### Alternatives

- [deque](https://github.com/petkaantonov/deque) by Petka Antonov
  - Efficient Deque implementation with initial size
  - Circular buffer
