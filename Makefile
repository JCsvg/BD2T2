# O PDF sai na raiz do projeto: make gera ./main.pdf, make clean apaga.
.PHONY: all clean
all:
	@bash latex/.make/build.sh
clean:
	@rm -rf latex/build main.pdf
