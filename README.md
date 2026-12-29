# Tehran route optimization

A route planner for all 22 districts of Tehran. The search algorithms are written in Python and run inside your browser.

This folder is generated. The Python code is in `data-*/project.zip`.

- Map data © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright). Buildings are not mapped completely in every district.
- Traffic is not live. It is built from one measured working day (S. Etemad et al., [arXiv:2309.09830](https://arxiv.org/abs/2309.09830),
  figure 4) and public GPS traces of OpenStreetMap contributors. About two thirds of the main road length is estimated from nearby roads,
  and small streets are assumed to slow down as much as the average main road.
- [Pyodide](https://github.com/pyodide/pyodide) (MPL-2.0), [deck.gl](https://github.com/visgl/deck.gl) (MIT),
  [Vazirmatn](https://github.com/rastikerdar/vazirmatn) (OFL-1.1)
