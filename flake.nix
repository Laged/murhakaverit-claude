{
  description = "Murhakaverit - Modern React website for Obsidian vault content";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            # Node.js ecosystem
            nodejs_22
            nodePackages.npm
            nodePackages.pnpm
            nodePackages.yarn

            # Development tools
            git
            curl
            jq

            # Optional: Vercel CLI for deployment
            nodePackages.vercel
          ];

          shellHook = ''
            echo "🚀 Murhakaverit development environment"
            echo "Node.js version: $(node --version)"
            echo "npm version: $(npm --version)"
            echo ""
            echo "Available commands:"
            echo "  npm run dev    - Start development server with Turbopack"
            echo "  npm run build  - Build for production"
            echo "  npm run start  - Start production server"
            echo "  npm run lint   - Run ESLint"
            echo "  vercel --prod  - Deploy to Vercel"
            echo ""
          '';

          # Let Next.js manage NODE_ENV automatically
        };
      });
}