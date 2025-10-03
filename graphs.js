// Graf implementering og visualisering
class Graph {
    constructor() {
        this.adjacencyList = {};
        this.nodes = new Map(); // Store node positions and info
    }

    addNode(id, x, y) {
        if (!this.adjacencyList[id]) {
            this.adjacencyList[id] = [];
            this.nodes.set(id, { x, y, id });
        }
    }

    addEdge(from, to) {
        if (!this.adjacencyList[from]) this.addNode(from, 0, 0);
        if (!this.adjacencyList[to]) this.addNode(to, 0, 0);

        // Add undirected edge
        if (!this.adjacencyList[from].includes(to)) {
            this.adjacencyList[from].push(to);
        }
        if (!this.adjacencyList[to].includes(from)) {
            this.adjacencyList[to].push(from);
        }
    }

    getNeighbors(nodeId) {
        return this.adjacencyList[nodeId] || [];
    }

    getAllNodes() {
        return Array.from(this.nodes.keys());
    }

    clear() {
        this.adjacencyList = {};
        this.nodes.clear();
    }

    dfsIterative(startNode) {
        const visited = new Set();
        const stack = [startNode];
        const result = [];

        while (stack.length > 0) {
            const currentNode = stack.pop();

            if (visited.has(currentNode)) {
                continue;
            }

            visited.add(currentNode);
            result.push(currentNode);

            const neighbors = this.getNeighbors(currentNode);
            for (let i = neighbors.length - 1; i >= 0; i--) {
                if (!visited.has(neighbors[i])) {
                    stack.push(neighbors[i]);
                }
            }
        }

        return result;
    }

    hasPath(startNode, endNode) {
        const visited = new Set();
        const stack = [startNode];

        // TODO: Løs øveopgaven
        while (stack.length > 0) {
            const currentNode = stack.pop();
        }

        return false;
    }
}

// Visualisering klasse
class GraphVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.graph = new Graph();

        // Visualisering state
        this.selectedNode = null;
        this.nodeIdCounter = 0;
        this.nodeRadius = 25;
        this.isCreatingEdge = false;
        this.edgeStartNode = null;

        // Animation state
        this.visitedNodes = new Set();
        this.currentPath = [];
        this.isAnimating = false;

        this.setupEventListeners();
        this.draw();
    }

    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));

        document.getElementById('findPathBtn').addEventListener('click', () => this.findPath());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearAll());
        document.getElementById('loadExampleBtn').addEventListener('click', () => this.loadExample());
        document.getElementById('generateExampleBtn').addEventListener('click', () => this.generateRandomGraph());
    }

    handleCanvasClick(e) {
        if (this.isAnimating) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Check if clicking on existing node
        const clickedNode = this.getNodeAt(x, y);

        if (clickedNode) {
            if (this.isCreatingEdge && this.edgeStartNode) {
                // Complete edge creation
                if (this.edgeStartNode !== clickedNode.id) {
                    this.graph.addEdge(this.edgeStartNode, clickedNode.id);
                    this.updateUI();
                }
                this.isCreatingEdge = false;
                this.edgeStartNode = null;
            } else {
                // Start edge creation
                this.isCreatingEdge = true;
                this.edgeStartNode = clickedNode.id;
            }
        } else {
            // Create new node
            const nodeId = String.fromCharCode(65 + this.nodeIdCounter); // A, B, C, ...
            this.graph.addNode(nodeId, x, y);
            this.nodeIdCounter++;
            this.isCreatingEdge = false;
            this.edgeStartNode = null;
            this.updateUI();
        }

        this.draw();
    }

    getNodeAt(x, y) {
        for (const [id, node] of this.graph.nodes) {
            const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
            if (distance <= this.nodeRadius) {
                return node;
            }
        }
        return null;
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw edges
        this.drawEdges();

        // Draw nodes
        this.drawNodes();

        // Draw temp edge if creating
        if (this.isCreatingEdge && this.edgeStartNode) {
            this.drawTempEdge();
        }
    }

    drawEdges() {
        this.ctx.strokeStyle = '#666';
        this.ctx.lineWidth = 2;

        const drawnEdges = new Set();

        for (const [fromId, node] of this.graph.nodes) {
            const neighbors = this.graph.getNeighbors(fromId);

            for (const toId of neighbors) {
                const edgeKey = [fromId, toId].sort().join('-');
                if (drawnEdges.has(edgeKey)) continue;
                drawnEdges.add(edgeKey);

                const fromNode = this.graph.nodes.get(fromId);
                const toNode = this.graph.nodes.get(toId);

                this.ctx.beginPath();
                this.ctx.moveTo(fromNode.x, fromNode.y);
                this.ctx.lineTo(toNode.x, toNode.y);
                this.ctx.stroke();
            }
        }
    }

    drawNodes() {
        for (const [id, node] of this.graph.nodes) {
            // Node circle
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, this.nodeRadius, 0, 2 * Math.PI);

            // Node color based on state
            if (this.visitedNodes.has(id)) {
                this.ctx.fillStyle = '#28a745'; // Green for visited
            } else if (this.edgeStartNode === id) {
                this.ctx.fillStyle = '#ffc107'; // Yellow for selected
            } else {
                this.ctx.fillStyle = '#007bff'; // Blue default
            }

            this.ctx.fill();
            this.ctx.strokeStyle = '#333';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Node label
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 16px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(id, node.x, node.y);
        }
    }

    drawTempEdge() {
        if (this.edgeStartNode) {
            const startNode = this.graph.nodes.get(this.edgeStartNode);
            // This would draw to mouse position, but we'll skip for simplicity
        }
    }

    updateUI() {
        const nodes = this.graph.getAllNodes();

        // Update dropdown menus
        const startSelect = document.getElementById('startNode');
        const endSelect = document.getElementById('endNode');

        const currentStart = startSelect.value;
        const currentEnd = endSelect.value;

        startSelect.innerHTML = '<option value="">Vælg start</option>';
        endSelect.innerHTML = '<option value="">Vælg slut</option>';

        nodes.forEach(nodeId => {
            const option1 = new Option(nodeId, nodeId);
            const option2 = new Option(nodeId, nodeId);
            startSelect.add(option1);
            endSelect.add(option2);
        });

        // Restore selections if still valid
        if (nodes.includes(currentStart)) startSelect.value = currentStart;
        if (nodes.includes(currentEnd)) endSelect.value = currentEnd;

        // Update graph info
        const info = document.getElementById('graphInfo');
        info.textContent = `Knuder: ${nodes.length}, Kanter: ${this.countEdges()}`;
    }

    countEdges() {
        let count = 0;
        const counted = new Set();

        for (const [nodeId, neighbors] of Object.entries(this.graph.adjacencyList)) {
            for (const neighbor of neighbors) {
                const edge = [nodeId, neighbor].sort().join('-');
                if (!counted.has(edge)) {
                    counted.add(edge);
                    count++;
                }
            }
        }

        return count;
    }

    findPath() {
        const startNode = document.getElementById('startNode').value;
        const endNode = document.getElementById('endNode').value;
        const resultDiv = document.getElementById('result');

        if (!startNode || !endNode) {
            this.showResult('Vælg både start- og slutknude', 'error');
            return;
        }

        // Reset visualization
        this.visitedNodes.clear();
        this.isAnimating = true;

        // Run DFS to find path
        const hasPath = this.graph.hasPath(startNode, endNode);

        // Simulate DFS traversal for visualization
        const traversalOrder = this.graph.dfsIterative(startNode);
        this.animateTraversal(traversalOrder, endNode, hasPath);
    }

    animateTraversal(traversalOrder, targetNode, hasPath) {
        let index = 0;
        const interval = setInterval(() => {
            if (index < traversalOrder.length) {
                this.visitedNodes.add(traversalOrder[index]);
                this.draw();

                // Check if we found the target
                if (traversalOrder[index] === targetNode) {
                    clearInterval(interval);
                    if (hasPath) {
                        this.showResult(`Path fundet! DFS besøgte: ${traversalOrder.slice(0, index + 1).join(' → ')}`, 'success');
                    } else {
                        this.showResult(`Ingen path fundet. DFS besøgte: ${traversalOrder.join(' → ')}`, 'error');
                    }
                    this.isAnimating = false;
                    return;
                }

                index++;
            } else {
                clearInterval(interval);
                if (hasPath) {
                    this.showResult(`Path fundet! DFS besøgte: ${traversalOrder.join(' → ')}`, 'success');
                } else {
                    this.showResult(`Ingen path fundet. DFS besøgte: ${traversalOrder.join(' → ')}`, 'error');
                }
                this.isAnimating = false;
            }
        }, 1000); // 1 second per step
    }

    showResult(message, type) {
        const resultDiv = document.getElementById('result');
        resultDiv.textContent = message;
        resultDiv.className = `result ${type}`;
        resultDiv.style.display = 'block';
    }

    clearAll() {
        this.graph.clear();
        this.visitedNodes.clear();
        this.nodeIdCounter = 0;
        this.isCreatingEdge = false;
        this.edgeStartNode = null;
        this.isAnimating = false;

        this.updateUI();
        this.draw();

        document.getElementById('result').style.display = 'none';
    }

    loadExample() {
        this.clearAll();

        // Create example graph from the document
        this.graph.addNode('A', 100, 100);
        this.graph.addNode('B', 200, 50);
        this.graph.addNode('C', 200, 150);
        this.graph.addNode('D', 300, 50);
        this.graph.addNode('E', 300, 150);
        this.graph.addNode('F', 400, 100);

        this.graph.addEdge('A', 'B');
        this.graph.addEdge('A', 'C');
        this.graph.addEdge('B', 'D');
        this.graph.addEdge('C', 'E');
        this.graph.addEdge('D', 'F');

        this.nodeIdCounter = 6; // Next node would be G

        this.updateUI();
        this.draw();

        // Set default start and end
        document.getElementById('startNode').value = 'A';
        document.getElementById('endNode').value = 'F';
    }

    generateRandomGraph() {
        this.clearAll();

        const nodeCount = 5 + Math.floor(Math.random() * 4); // 5-8 nodes
        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;
        const margin = 50;

        // Generate random node positions
        for (let i = 0; i < nodeCount; i++) {
            const nodeId = String.fromCharCode(65 + i); // A, B, C, ...
            const x = margin + Math.random() * (canvasWidth - 2 * margin);
            const y = margin + Math.random() * (canvasHeight - 2 * margin);
            this.graph.addNode(nodeId, x, y);
        }

        const nodes = this.graph.getAllNodes();

        // Create a connected graph using a spanning tree approach
        const connected = new Set([nodes[0]]);
        const unconnected = new Set(nodes.slice(1));

        // First, ensure the graph is connected by creating a spanning tree
        while (unconnected.size > 0) {
            const connectedNode = Array.from(connected)[Math.floor(Math.random() * connected.size)];
            const unconnectedNode = Array.from(unconnected)[Math.floor(Math.random() * unconnected.size)];

            this.graph.addEdge(connectedNode, unconnectedNode);
            connected.add(unconnectedNode);
            unconnected.delete(unconnectedNode);
        }

        // Add some additional random edges to make it more interesting
        const additionalEdges = Math.floor(Math.random() * 3) + 1; // 1-3 extra edges
        for (let i = 0; i < additionalEdges; i++) {
            const node1 = nodes[Math.floor(Math.random() * nodes.length)];
            const node2 = nodes[Math.floor(Math.random() * nodes.length)];

            if (node1 !== node2 && !this.graph.getNeighbors(node1).includes(node2)) {
                this.graph.addEdge(node1, node2);
            }
        }

        this.nodeIdCounter = nodeCount;
        this.updateUI();
        this.draw();

        // Set random start and end nodes
        const randomStart = nodes[Math.floor(Math.random() * nodes.length)];
        let randomEnd = nodes[Math.floor(Math.random() * nodes.length)];
        while (randomEnd === randomStart) {
            randomEnd = nodes[Math.floor(Math.random() * nodes.length)];
        }

        document.getElementById('startNode').value = randomStart;
        document.getElementById('endNode').value = randomEnd;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    const visualizer = new GraphVisualizer('graphCanvas');
    console.log('Graf visualizer initialiseret');
});
