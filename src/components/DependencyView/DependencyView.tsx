import { type FunctionComponent, useEffect, useRef } from "react";
import { Vec3, StandardMaterial, Color, Entity } from "playcanvas";
import { usePlayCanvas } from "../../hooks/usePlayCanvas";
import { type DependencyViewProps } from "./DependencyView.types.ts";



export const DependencyView: FunctionComponent<DependencyViewProps> = ({ graph }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const app = usePlayCanvas(canvasRef);

  const layoutNodes = () => {
    if (!app || !graph) return [];

    const nodes: { name: string; pos: Vec3 }[] = [];
    const n = graph.size;
    const radius = 10;
    const angleStep = (Math.PI * 2) / n;
    let i = 0;

    for (const pkg of graph.keys()) {
      const angle = i * angleStep;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      nodes.push({ name: pkg, pos: new Vec3(x, y, 0) });
      i++;
    }
    return nodes;
  };

  const drawGraph = () => {
    if (!app || !graph) return;
    const root = app.root;
    root.children.forEach((graphNode) => root.removeChild(graphNode));

    const nodeMat = new StandardMaterial();
    nodeMat.diffuse = new Color(0.3, 0.6, 0.9);
    nodeMat.update();


    const nodes = layoutNodes();

    const nodeEntities = new Map<string, Entity>();

    // Create nodes
    nodes.forEach(({ name, pos }) => {
      const e = new Entity();
      e.addComponent("mesh", {
        type: "sphere",
        radius: 0.5,
        height: 1,
      });
      e.addComponent("material", { material: nodeMat });
      e.setLocalPosition(pos);
      root.addChild(e);
      nodeEntities.set(name, e);
    });

    // Create edges
    graph.forEach((deps, pkg) => {
      const from = nodeEntities.get(pkg);
      if (!from) return;
      deps.forEach((dep) => {
        const to = nodeEntities.get(dep);
        if (!to) return;

        const fromPos = new Vec3();
        const toPos = new Vec3();
        from.getLocalPosition(fromPos);
        to.getLocalPosition(toPos);

        const edge = new Entity();

        root.addChild(edge);
      });
    });
  };

  // Redraw when graph changes
  useEffect(() => {
    if (!app) return;
    drawGraph();
  }, [app, graph]);


  return (
    <>
      <p>WIP: the visualisation is incomplete</p>
      <canvas ref={canvasRef} style={{ width: "100%", height: "500px" }} />
    </>)
};
