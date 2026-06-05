import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Tipos de blocos disponíveis com cores pastel
const BLOCK_TYPES = {
  PINK: { color: 0xFFB3D9, name: 'Rosa' },
  LAVENDER: { color: 0xE6D5F0, name: 'Lavanda' },
  MINT: { color: 0xD4F5E8, name: 'Menta' },
  PEACH: { color: 0xFFD4B4, name: 'Pêssego' },
  LIGHT_BLUE: { color: 0xB4E7FF, name: 'Azul Claro' },
  PALE_YELLOW: { color: 0xFFFACD, name: 'Amarelo Pálido' },
  ROSE_GOLD: { color: 0xF0D9E8, name: 'Ouro Rosa' },
  SOFT_PURPLE: { color: 0xDCC9E8, name: 'Roxo Suave' },
};

interface Block {
  x: number;
  y: number;
  z: number;
  type: keyof typeof BLOCK_TYPES;
  mesh?: THREE.Mesh;
}

interface GameEngineProps {
  selectedBlockType?: keyof typeof BLOCK_TYPES;
  onBlocksChange?: (blocks: Block[]) => void;
}

export const GameEngine: React.FC<GameEngineProps> = ({ 
  selectedBlockType = 'PINK',
  onBlocksChange 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const blocksRef = useRef<Block[]>([]);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);
  const previewBlockRef = useRef<THREE.Mesh | null>(null);
  const blockSizeRef = useRef(1);

  useEffect(() => {
    if (!containerRef.current) return;

    // Inicializar cena
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfff5f9);
    scene.fog = new THREE.Fog(0xfff5f9, 150, 300);
    sceneRef.current = scene;

    // Inicializar câmera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(12, 10, 12);
    camera.lookAt(0, 2, 0);
    cameraRef.current = camera;

    // Inicializar renderizador
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Iluminação ambiente
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Iluminação direcional
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(25, 25, 25);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.far = 60;
    directionalLight.shadow.camera.left = -40;
    directionalLight.shadow.camera.right = 40;
    directionalLight.shadow.camera.top = 40;
    directionalLight.shadow.camera.bottom = -40;
    directionalLight.shadow.bias = -0.001;
    scene.add(directionalLight);

    // Grid helper para visualização
    const gridHelper = new THREE.GridHelper(20, 20, 0xd4d4d8, 0xe4e4e7);
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);
    gridHelperRef.current = gridHelper;

    // Adicionar alguns blocos iniciais
    const initialBlocks: Block[] = [
      { x: 0, y: 0, z: 0, type: 'PINK' },
      { x: 1, y: 0, z: 0, type: 'LAVENDER' },
      { x: -1, y: 0, z: 0, type: 'MINT' },
      { x: 0, y: 1, z: 0, type: 'PEACH' },
    ];

    initialBlocks.forEach(block => {
      addBlockToScene(scene, block);
      blocksRef.current.push(block);
    });

    // Criar bloco de pré-visualização
    const previewGeometry = new THREE.BoxGeometry(blockSizeRef.current, blockSizeRef.current, blockSizeRef.current);
    const previewMaterial = new THREE.MeshStandardMaterial({
      color: BLOCK_TYPES[selectedBlockType].color,
      transparent: true,
      opacity: 0.4,
      roughness: 0.7,
    });
    const previewBlock = new THREE.Mesh(previewGeometry, previewMaterial);
    previewBlock.visible = false;
    scene.add(previewBlock);
    previewBlockRef.current = previewBlock;

    // Controles de câmera
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 2) return; // Ignorar botão direito
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      // Atualizar posição do mouse para raycasting
      mouseRef.current.x = (e.clientX / renderer.domElement.clientWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / renderer.domElement.clientHeight) * 2 + 1;

      // Atualizar pré-visualização do bloco
      updatePreviewBlock(scene, camera);

      if (isDragging && cameraRef.current) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;

        const radius = cameraRef.current.position.length();
        const theta = Math.atan2(cameraRef.current.position.z, cameraRef.current.position.x);
        const phi = Math.acos(cameraRef.current.position.y / radius);

        const newTheta = theta - deltaX * 0.01;
        const newPhi = Math.max(0.1, Math.min(Math.PI - 0.1, phi + deltaY * 0.01));

        cameraRef.current.position.x = radius * Math.sin(newPhi) * Math.cos(newTheta);
        cameraRef.current.position.y = radius * Math.cos(newPhi);
        cameraRef.current.position.z = radius * Math.sin(newPhi) * Math.sin(newTheta);
        cameraRef.current.lookAt(0, 2, 0);

        previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onMouseClick = (e: MouseEvent) => {
      if (isDragging || e.button !== 0) return; // Apenas botão esquerdo

      raycasterRef.current.setFromCamera(mouseRef.current, camera);

      const meshes = blocksRef.current.map(b => b.mesh).filter(Boolean) as THREE.Mesh[];
      const intersects = raycasterRef.current.intersectObjects(meshes);

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object;
        const clickedBlock = blocksRef.current.find(b => b.mesh === clickedMesh);

        if (clickedBlock) {
          // Remover bloco com animação
          removeBlockWithAnimation(scene, clickedBlock);
          blocksRef.current = blocksRef.current.filter(b => b !== clickedBlock);
          onBlocksChange?.(blocksRef.current);
        }
      } else {
        // Adicionar novo bloco
        const direction = raycasterRef.current.ray.direction.normalize();
        const newX = Math.round(direction.x * 3);
        const newY = Math.round(direction.y * 3 + 1);
        const newZ = Math.round(direction.z * 3);

        // Evitar sobreposição
        const exists = blocksRef.current.some(b => b.x === newX && b.y === newY && b.z === newZ);
        if (!exists) {
          const newBlock: Block = {
            x: newX,
            y: newY,
            z: newZ,
            type: selectedBlockType,
          };

          addBlockToScene(scene, newBlock);
          blocksRef.current.push(newBlock);
          onBlocksChange?.(blocksRef.current);
        }
      }
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('click', onMouseClick);
    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // Loop de animação
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Lidar com redimensionamento
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      renderer.domElement.removeEventListener('mousemove', onMouseMove);
      renderer.domElement.removeEventListener('mouseup', onMouseUp);
      renderer.domElement.removeEventListener('click', onMouseClick);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [selectedBlockType, onBlocksChange]);

  return <div ref={containerRef} className="w-full h-full" />;

  function updatePreviewBlock(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    if (!previewBlockRef.current) return;

    raycasterRef.current.setFromCamera(mouseRef.current, camera);
    const meshes = blocksRef.current.map(b => b.mesh).filter(Boolean) as THREE.Mesh[];
    const intersects = raycasterRef.current.intersectObjects(meshes);

    if (intersects.length > 0) {
      const point = intersects[0].point;
      const normal = intersects[0].face?.normal || new THREE.Vector3(0, 1, 0);
      
      const newPos = point.clone().add(normal.multiplyScalar(blockSizeRef.current / 2));
      previewBlockRef.current.position.copy(newPos.round());
      previewBlockRef.current.visible = true;
    } else {
      previewBlockRef.current.visible = false;
    }
  }
};

function addBlockToScene(scene: THREE.Scene, block: Block) {
  const blockSize = 1;
  const geometry = new THREE.BoxGeometry(blockSize, blockSize, blockSize);
  
  // Criar material com cor do tipo de bloco
  const blockColor = BLOCK_TYPES[block.type].color;
  const material = new THREE.MeshStandardMaterial({
    color: blockColor,
    roughness: 0.6,
    metalness: 0.05,
    envMapIntensity: 1,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(block.x, block.y, block.z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.scale.set(1, 1, 1);

  // Adicionar brilho suave nas arestas
  const edges = new THREE.EdgesGeometry(geometry);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ 
      color: 0xffffff, 
      linewidth: 1,
      transparent: true, 
      opacity: 0.2 
    })
  );
  mesh.add(line);

  scene.add(mesh);
  block.mesh = mesh;
}

function removeBlockWithAnimation(scene: THREE.Scene, block: Block) {
  if (block.mesh) {
    // Animação de remoção
    const startScale = { x: 1, y: 1, z: 1 };
    const startOpacity = 1;
    
    const animate = () => {
      if (!block.mesh) return;
      
      block.mesh.scale.x *= 0.95;
      block.mesh.scale.y *= 0.95;
      block.mesh.scale.z *= 0.95;
      
      if (block.mesh.material instanceof THREE.MeshStandardMaterial) {
        block.mesh.material.opacity = (block.mesh.material.opacity || 1) * 0.9;
      }

      if (block.mesh.scale.x > 0.1) {
        requestAnimationFrame(animate);
      } else {
        scene.remove(block.mesh);
        block.mesh.geometry.dispose();
        (block.mesh.material as THREE.Material).dispose();
      }
    };
    
    animate();
  }
}

export { BLOCK_TYPES };
