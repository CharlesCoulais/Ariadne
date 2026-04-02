# Ariadne
Optimize a repetiting tree walking through a DOM by memoizing the path to targeted nodes

## Use case
- A script walk through a node tree in a DOM, but use only a few targeted nodes (for example to attach event listeners).
- Then the node tree is cloned, like if we want to create instance of a component.
- The listeners are not part of the cloning operation, so we have to re-do the walk.
- So we do a repetitive operation, testing each node to find the ones we need.

## What Ariadne do
- **Ariadne** do a initial walk in an initial node tree, for traking the targeted nodes.
- It create a mapping based on the structure of the three, called a *thread*.
- In a *thread*, the mapping is a data tree reproducing the paths in the tree to access to the targets.
- Then we can use this *thread* to follow it and make an optimised walk in a clone of the original tree.

## How use it
Look  an example in the test html file.

- It create a *thread* based on an arbitrary node tree in body element, targeting span elements.
- The function passed to the *thread* construct test each node of the tree.
- If the node is a span, Ariadne save his path in the *thread* and mark it as leaf with the value returned.
- Then the body is cloned and we use the *thread* to find targets in the clone.
