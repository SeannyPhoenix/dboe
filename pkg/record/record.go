package record

import (
	"github.com/seannyphoenix/binarytime/pkg/binarytime"
)

type Record struct {
	ID           string          `csv:"id"`
	Timestamp    binarytime.Date `csv:"timestamp"`
	Entity       string          `csv:"entity"`
	Relationship string          `csv:"relationship"`
	Data         string          `csv:"data"`
}
